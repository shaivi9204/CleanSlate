# In services/chatbot_service.py
import os
from typing import Dict, List, Optional, Any
import logging
from groq import Groq
import json
import re
from datetime import datetime
import uuid
import traceback

# Set up more detailed logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

class NicotineTrackingChatbot:
    def __init__(self):
        self.groq_client = None
        
        # Initialize Groq client if API key is available
        groq_api_key = os.getenv("GROQ_API_KEY")
        
        if not groq_api_key:
            logger.error("GROQ_API_KEY environment variable not found")
            return
        
        if not groq_api_key.strip():
            logger.error("GROQ_API_KEY environment variable is empty")
            return
            
        if not groq_api_key.startswith("gsk_"):
            logger.warning(f"GROQ_API_KEY may be invalid - does not start with 'gsk_'")
        
        try:
            logger.info("Attempting to initialize Groq client...")
            self.groq_client = Groq(api_key=groq_api_key)
            
            # Test connectivity with a simple API call
            test_response = self.groq_client.chat.completions.create(
                model="meta-llama/llama-4-scout-17b-16e-instruct",
                messages=[{"role": "user", "content": "Hello"}]
            )
            
            logger.info(f"Successfully initialized and tested Groq client with Scout model")
            logger.info(f"Test response ID: {test_response.id}")
        except ModuleNotFoundError as e:
            logger.error(f"Groq package not installed: {e}")
            logger.error("Try installing with: pip install groq")
            self.groq_client = None
        except ImportError as e:
            logger.error(f"Import error when initializing Groq client: {e}")
            self.groq_client = None
        except Exception as e:
            logger.error(f"Error initializing Groq client: {e}")
            logger.error(f"Error type: {type(e).__name__}")
            logger.error(f"Traceback: {traceback.format_exc()}")
            self.groq_client = None
        
        # Define cigarette types with nicotine content
        self.cigarette_types = {
            "light": {"nicotine": 0.6, "description": "Light/Ultra-light cigarettes"},
            "regular": {"nicotine": 1.2, "description": "Regular/Full-flavor cigarettes"},
            "strong": {"nicotine": 1.8, "description": "Strong/Unfiltered cigarettes"}
        }

    def get_cigarette_types(self):
        """Return available cigarette types for the API endpoint."""
        return [{"name": ctype, "nicotine": info["nicotine"], "description": info["description"]} 
                for ctype, info in self.cigarette_types.items()]

    def get_welcome_message(self):
        """Return the welcome message for the API endpoint."""
        return "Welcome to the Nicotine Reduction Assistant. I'll help you create a personalized plan to reduce your nicotine intake."

    async def handle_initial_setup(self, user_data):
        """Handle initial user setup with data provided through the setup endpoint."""
        try:
            # Extract cigarette type nicotine content
            cigarette_type = user_data.cigarette_type.lower()
            if cigarette_type in self.cigarette_types:
                nicotine_content = self.cigarette_types[cigarette_type]["nicotine"]
            else:
                # Default to regular if type not found
                cigarette_type = "regular"
                nicotine_content = self.cigarette_types["regular"]["nicotine"]
            
            # Prepare user data
            processed_user_data = {
                "age": user_data.age,
                "gender": user_data.gender,
                "years_smoking": user_data.years_smoking,
                "daily_cigarettes": user_data.cigarettes_per_day,
                "cigarette_type": cigarette_type,
                "nicotine_content": nicotine_content
            }
            
            # Create plan using API
            system_message = {
                "role": "system",
                "content": self._get_system_prompt(processed_user_data, "ready_for_plan")
            }
            
            user_prompt = f"""Based on the user data:
                - Age: {processed_user_data['age']}
                - Years smoking: {processed_user_data['years_smoking']}
                - Daily cigarettes: {processed_user_data['daily_cigarettes']}
                - Cigarette type: {processed_user_data['cigarette_type']} ({processed_user_data['nicotine_content']}mg nicotine)

                Create a detailed 8-week nicotine reduction plan. Calculate the daily nicotine intake (cigarettes × nicotine content per cigarette), and suggest a gradual weekly reduction schedule. Include weekly targets both in mg of nicotine and equivalent number of cigarettes. Add an encouraging message."""
            
            messages = [
                system_message,
                {"role": "user", "content": user_prompt}
            ]
            
            plan_response = await self._process_with_groq(messages)
            
            # Clean the response to remove any metadata
            clean_response = self._clean_response(plan_response)
            
            # Extract plan data
            plan_data = self._extract_plan_data(processed_user_data)
            
            # Return response in the format expected by the setup endpoint
            return {
                "message": clean_response,
                "plan": plan_data,
                "user_data": processed_user_data,
                "session_state": {
                    "state": "plan_created",
                    "user_data": processed_user_data
                }
            }
            
        except Exception as e:
            logger.error(f"Error in handle_initial_setup: {str(e)}")
            logger.error(f"Traceback: {traceback.format_exc()}")
            raise Exception(f"Failed to create reduction plan: {str(e)}")

    def _extract_plan_data(self, user_data):
        """Extract plan data from user data for the response."""
        daily_nicotine = user_data["daily_cigarettes"] * user_data["nicotine_content"]
        
        # Calculate a simple reduction plan
        weekly_targets = []
        target_weeks = 8
        final_target = daily_nicotine * 0.2  # 80% reduction
        weekly_reduction = (daily_nicotine - final_target) / target_weeks
        
        for i in range(target_weeks):
            target = daily_nicotine - (weekly_reduction * (i + 1))
            target = max(target, final_target)  # Ensure we don't go below final target
            weekly_targets.append(round(target, 1))
        
        return {
            "current_nicotine": daily_nicotine,
            "target_nicotine": final_target,
            "duration_weeks": target_weeks,
            "weekly_targets": weekly_targets
        }

    async def get_response(self, user_message: str, history: List = None, session: Dict = None) -> Dict:
        """
        Get a response from the chatbot using the Groq API for state management.
        Compatible with the chat endpoint in routes.py.
        """
        try:
            # Log the incoming message
            logger.info(f"Received message: {user_message}")
            
            # Check if session exists and has valid state
            current_state = "welcome"
            user_data = {}
            
            if session and isinstance(session, dict):
                current_state = session.get("state", "welcome")
                user_data = session.get("user_data", {})
            
            logger.info(f"Current state: {current_state}")
            
            # Check if Groq client is initialized
            if not self.groq_client:
                logger.warning("Groq client not initialized. Using fallback response.")
                return {
                    "response": "I'm here to help with your nicotine reduction journey. What would you like to know? (Note: Some advanced features may be limited at the moment.)",
                    "session_state": {
                        "state": current_state,
                        "user_data": user_data
                    }
                }
            
            # Transform history to format for LLM if provided
            formatted_history = []
            if history:
                for msg in history:
                    if isinstance(msg, dict) and "role" in msg and "message" in msg:
                        formatted_history.append({
                            "role": msg["role"],
                            "content": msg["message"]
                        })
                    # Handle the case where history comes from DB objects
                    elif hasattr(msg, 'role') and hasattr(msg, 'message'):
                        formatted_history.append({
                            "role": msg.role,
                            "content": msg.message
                        })
            
            # Prepare conversation context for API
            system_prompt = self._get_system_prompt(user_data, current_state)
            
            # Take at most last 10 messages to avoid context length issues
            if len(formatted_history) > 10:
                formatted_history = formatted_history[-10:]
            
            # Add the current user message if not already in history
            formatted_history.append({"role": "user", "content": user_message})
            
            # Prepare messages for Groq
            messages = [
                {"role": "system", "content": system_prompt}
            ] + formatted_history
            
            # Get response from API
            bot_response = await self._process_with_groq(messages)
            
            # Try to parse state information from the response
            new_state, extracted_data = self._extract_state_from_response(bot_response, current_state, user_data)
            
            # Clean the response to remove any JSON markers
            clean_response = self._clean_response(bot_response)
            
            # For the plan_created state, try to extract additional metadata
            metadata = None
            risk_assessment = None
            support_strategies = None
            plan = None
            
            if new_state == "plan_created":
                # Try to extract plan details if available
                plan = self._extract_plan_data(extracted_data)
                
                # Set metadata for frontend
                metadata = {
                    "type": "reduction_plan",
                    "week": 1,
                    "created_at": datetime.now().isoformat()
                }
            
            # Return the response in a format compatible with routes.py
            return {
                "response": clean_response,
                "session_state": {
                    "state": new_state,
                    "user_data": extracted_data
                },
                "metadata": metadata,
                "risk_assessment": risk_assessment,
                "support_strategies": support_strategies,
                "plan": plan
            }
                
        except Exception as e:
            logger.error(f"Error generating response: {str(e)}")
            logger.error(f"Traceback: {traceback.format_exc()}")
            return {
                "response": "I apologize for the technical difficulty. How can I help you with your nicotine reduction journey today?",
                "session_state": {
                    "state": "error",
                    "error": str(e)
                }
            }

    def _get_system_prompt(self, user_data, current_state="welcome"):
        """Generate system prompt based on the current state and user data."""
        cigarette_types_info = json.dumps(self.cigarette_types)
        
        # Base system prompt
        base_prompt = f"""You are a helpful assistant specializing in nicotine reduction and smoking cessation. Your role is to provide empathetic, informative responses while helping users create and follow a personalized plan to reduce their nicotine intake.

The available cigarette types and their nicotine content are: {cigarette_types_info}

Current conversation state: {current_state}

"""
        
        # Add user data if available
        if user_data:
            user_info = "\nUser information:"
            for key, value in user_data.items():
                if key != "conversation_history":
                    user_info += f"\n- {key}: {value}"
            base_prompt += user_info
        
        # Add state-specific instructions
        if current_state == "welcome" or current_state == "initial":
            base_prompt += """
You should welcome the user and explain that you'll help them create a personalized nicotine reduction plan.
Ask for their age, as this is important for developing an appropriate plan.
If they've already provided their age, ask how many years they've been smoking."""

        elif current_state == "age":
            base_prompt += """
The user has provided their age. Thank them and ask how many years they've been smoking."""

        elif current_state == "years_smoking":
            base_prompt += """
The user has provided how long they've been smoking. Ask them what type of cigarettes they smoke (light, regular, or strong)."""

        elif current_state == "cigarette_type":
            base_prompt += """
The user has provided their cigarette type. Ask how many cigarettes they smoke per day."""

        elif current_state == "daily_count":
            base_prompt += """
The user has provided how many cigarettes they smoke daily. Ask what time they usually wake up."""

        elif current_state == "wake_time":
            base_prompt += """
The user has provided their wake-up time. Ask what time they usually go to bed."""

        elif current_state == "sleep_time":
            base_prompt += """
The user has provided their sleep time. Suggest creating a personalized reduction plan."""

        elif current_state == "ready_for_plan":
            base_prompt += """
The user is ready for their plan. Create a detailed 8-week nicotine reduction plan with weekly targets."""

        elif current_state == "plan_created":
            base_prompt += """
The user's nicotine reduction plan has been created. Address any questions they have about their plan.
Offer specific advice for managing cravings, withdrawal symptoms, or challenging situations.
If they ask about their progress, provide encouragement and suggest tracking methods."""

        # Include metadata for state tracking
        base_prompt += """
After analyzing the user's message, include a JSON section at the end of your response only visible to the system with metadata including:
1. The next conversation state
2. Any extracted user data
3. The type of message (e.g., information, plan, advice)

Format this as: <STATE_DATA>{"next_state": "state_name", "extracted_data": {"key": "value"}, "message_type": "type"}</STATE_DATA>

The possible states are: welcome, initial, age, years_smoking, cigarette_type, daily_count, wake_time, sleep_time, ready_for_plan, plan_created, general.

When extracting data, try to identify:
- age: as a number
- years_smoking: as a number
- cigarette_type: as "light", "regular", or "strong"
- daily_cigarettes: as a number
- wake_up_time: as a string (e.g., "7 AM")
- sleep_time: as a string (e.g., "11 PM")

DO NOT include this JSON section in a code block or make it visible to the user. Your regular response should be natural without mentioning this metadata.
"""
        
        return base_prompt

    async def _process_with_groq(self, messages: List[Dict]) -> str:
        """Process a message using the Groq API."""
        if not self.groq_client:
            logger.error("Attempt to use Groq API but client is not initialized")
            return "I'm sorry, I'm having trouble connecting to my knowledge base. Let's continue with your plan. <STATE_DATA>{\"next_state\": \"general\", \"extracted_data\": {}, \"message_type\": \"fallback\"}</STATE_DATA>"
        
        try:
            logger.info("Sending request to Groq API")
            chat_completion = self.groq_client.chat.completions.create(
                model="meta-llama/llama-4-scout-17b-16e-instruct",
                messages=messages
            )
            
            logger.info(f"Received response from Groq API with ID: {chat_completion.id}")
            return chat_completion.choices[0].message.content
        except Exception as e:
            logger.error(f"Error with Groq API: {e}")
            logger.error(f"Error type: {type(e).__name__}")
            logger.error(f"Traceback: {traceback.format_exc()}")
            return "I'm here to help with your nicotine reduction journey. What would you like to know about your plan or managing cravings? <STATE_DATA>{\"next_state\": \"general\", \"extracted_data\": {}, \"message_type\": \"fallback\"}</STATE_DATA>"

    def _extract_state_from_response(self, response: str, current_state: str, current_user_data: Dict) -> tuple:
        """Extract state information from the response."""
        try:
            # Look for the state data in the response
            state_pattern = re.compile(r'<STATE_DATA>(.*?)</STATE_DATA>', re.DOTALL)
            state_match = state_pattern.search(response)
            
            if state_match:
                state_json = state_match.group(1)
                state_data = json.loads(state_json)
                
                next_state = state_data.get("next_state", current_state)
                extracted_data = state_data.get("extracted_data", {})
                
                # Make a copy of current user data to avoid modifying the original
                updated_user_data = current_user_data.copy() if current_user_data else {}
                
                # Merge extracted data with current user data
                updated_user_data.update(extracted_data)
                
                return next_state, updated_user_data
        except Exception as e:
            logger.error(f"Error extracting state from response: {e}")
            logger.error(f"Traceback: {traceback.format_exc()}")
        
        # If no state data found or error, return current state and user data
        return current_state, current_user_data

    def _clean_response(self, response: str) -> str:
        """Remove state data from the response."""
        # Remove the state data section
        cleaned = re.sub(r'<STATE_DATA>.*?</STATE_DATA>', '', response, flags=re.DOTALL)
        # Trim any extra whitespace
        cleaned = cleaned.strip()
        return cleaned