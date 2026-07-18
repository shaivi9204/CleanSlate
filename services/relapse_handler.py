from dotenv import load_dotenv
import os
import requests
import json
from typing import Dict, Any, List, Optional

class RelapseHandler:
    def __init__(self):
        load_dotenv()
        self.model_name = "meta-llama/llama-4-scout-17b-16e-instruct"
        self.api_key = os.getenv("GROQ_API_KEY")
        self.api_url = "https://api.groq.com/openai/v1/chat/completions"
        
        # Configuration for responses
        self.temperature = 0.7
        
        # Track user state across conversations
        self.user_data = {}
    
    def _call_model(self, prompt: str) -> str:
        """Call the Groq API with the given prompt."""
        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {self.api_key}"
        }
        
        payload = {
            "model": self.model_name,
            "messages": [{"role": "user", "content": prompt}],
            "temperature": self.temperature
        }
        
        try:
            response = requests.post(self.api_url, headers=headers, json=payload)
            response.raise_for_status()
            return response.json()["choices"][0]["message"]["content"]
        except requests.exceptions.RequestException as e:
            return f"Error generating support message: {str(e)}"
    
    def generate_support_message(self, context: str) -> str:
        """Generate a supportive message for someone experiencing nicotine cravings or relapse."""
        
        system_prompt = """You are a compassionate support coach specialized in helping people overcome nicotine addiction. 
        Your role is to provide empathetic, non-judgmental support to someone who may be experiencing cravings or has relapsed.
        Focus on:
        1. Acknowledging their feelings without judgment
        2. Reminding them of their progress and strength
        3. Offering practical coping strategies for the immediate craving
        4. Providing motivation based on their personal goals
        5. Suggesting healthy alternatives to smoking
        6. Keep them distracted by starting a comversational topic.
        
        Keep responses warm, encouraging, and action-oriented. Never be judgmental about relapses - frame them as learning opportunities."""
        
        full_prompt = f"{system_prompt}\n\nUser context: {context}\n\nProvide a supportive response:"
        
        return self._call_model(full_prompt)
    
    def track_user_progress(self, user_id: str, days_smoke_free: int, triggers: List[str]) -> None:
        """Track a user's progress to personalize future support messages."""
        if user_id not in self.user_data:
            self.user_data[user_id] = {}
        
        self.user_data[user_id]["days_smoke_free"] = days_smoke_free
        self.user_data[user_id]["triggers"] = triggers
    
    def suggest_coping_strategy(self, trigger: str) -> str:
        """Suggest specific coping strategies based on identified triggers."""
        
        trigger_prompt = f"""The user is experiencing a nicotine craving triggered by: {trigger}
        
        Provide 2-3 specific, practical coping strategies that directly address this trigger. 
        Include both immediate distraction techniques and longer-term behavioral replacement strategies.
        Format your response as direct advice to the user."""
        
        return self._call_model(trigger_prompt)
    
    def celebrate_milestone(self, user_id: str, days: int) -> str:
        """Generate a celebratory message for reaching a smoke-free milestone."""
        
        user_data = self.user_data.get(user_id, {})
        context = f"The user has been smoke-free for {days} days."
        
        if "goals" in user_data:
            context += f" Their personal goals for quitting include: {', '.join(user_data['goals'])}."
        
        milestone_prompt = f"""Generate an enthusiastic, motivating celebration message for someone who has reached a significant milestone in their quit journey.
        
        User context: {context}
        
        Include:
        1. Congratulations on the specific milestone
        2. One fact about the health benefits they've already gained
        3. Encouragement to continue
        4. Recognition of how difficult this achievement is"""
        
        return self._call_model(milestone_prompt)
    
    def handle_relapse(self, user_id: str, relapse_context: str) -> str:
        """Generate a supportive response to someone who has relapsed."""
        
        user_data = self.user_data.get(user_id, {})
        previous_streak = user_data.get("days_smoke_free", 0)
        
        relapse_prompt = f"""The user has experienced a relapse in their quit journey after {previous_streak} days smoke-free. 
        
        Their description of what happened: "{relapse_context}"
        
        Provide a supportive, non-judgmental response that:
        1. Acknowledges their feelings without criticism
        2. Frames this as a common part of the quitting process, not a failure
        3. Helps them learn from this experience
        4. Encourages them to start again, building on what they've learned
        5. Offers 1-2 specific strategies to handle similar situations in the future"""
        
        return self._call_model(relapse_prompt)
    
    # def generate_daily_motivation(self, user_id: str) -> str:
    #     """Generate a daily motivational message customized to the user."""
        
    #     user_data = self.user_data.get(user_id, {})
    #     days = user_data.get("days_smoke_free", 0)
        
    #     motivation_prompt = f"""Create a brief, powerful motivational message for someone who has been smoke-free for {days} days.
        
    #     Keep it under 100 words, uplifting, and focused on today's challenge.
    #     Include one small, specific action they can take today to stay on track."""
        
    #     return self._call_model(motivation_prompt)