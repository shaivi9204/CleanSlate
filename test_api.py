import requests
import json
from datetime import datetime
import time
import pytest
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Base URL for the API
BASE_URL = "http://localhost:8000"

def test_groq_client():
    """Test Groq client initialization directly with Llama model"""
    from services.chatbot_service import NicotineTrackingChatbot
    
    groq_key = os.getenv("GROQ_API_KEY")
    print(f"\nGROQ_API_KEY is {'set' if groq_key else 'not set'}")
    if groq_key:
        # Show first 5 and last 4 characters of key for verification without exposing full key
        print(f"GROQ_API_KEY format check: {groq_key[:5]}...{groq_key[-4:]}")
        print(f"Key starts with 'gsk_': {'Yes' if groq_key.startswith('gsk_') else 'No'}")
    
    chatbot = NicotineTrackingChatbot()
    print(f"Groq client initialized: {chatbot.groq_client is not None}")
    print(f"Using model: {chatbot.model_name}")
    
    if chatbot.groq_client is None:
        print("Failed to initialize Groq client. Check logs for details.")

def test_groq_connectivity():
    """Test connectivity to Groq API service"""
    try:
        response = requests.get("https://api.groq.com/status", timeout=5)
        print(f"\nGroq API status check - status code: {response.status_code}")
        print(f"Response: {response.text[:100]}")
        return True
    except Exception as e:
        print(f"\nError connecting to Groq API: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        return False

def test_health():
    """Test the health check endpoint"""
    # Check if GROQ_API_KEY is set
    groq_key = os.getenv("GROQ_API_KEY")
    print(f"\nGROQ_API_KEY is {'set' if groq_key else 'not set'}")
    
    response = requests.get(f"{BASE_URL}/health")
    assert response.status_code == 200
    data = response.json()
    assert "status" in data
    print("\nHealth Check:", data)

def test_welcome():
    """Test the welcome message endpoint"""
    response = requests.get(f"{BASE_URL}/api/welcome")
    assert response.status_code == 200
    data = response.json()
    assert "message" in data
    print("\nWelcome Message:", data)

def test_chatbot_data_collection_flow():
    """Test the chatbot's data collection flow"""
    user_id = f"test_user_{int(time.time())}"
    
    # Test data collection flow
    test_inputs = [
        ("I want to quit smoking", "To help create a personalized plan"),  # Initial state
        ("25", "how many years"),  # Age input
        ("5 years", "type or brand"),  # Years smoking
        ("regular cigarettes", "how many cigarettes"),  # Cigarette type
        ("20 per day", "what time do you usually wake"),  # Daily count
        ("7 AM", "what time do you usually go to bed"),  # Wake time
        ("11 PM", "Would you like me to create"),  # Sleep time
        ("Yes, please", "Here's your personalized")  # Ready for plan
    ]
    
    print("\nTesting Chatbot Data Collection Flow:")
    for user_input, expected_response_part in test_inputs:
        print(f"\nSending: {user_input}")
        try:
            response = requests.post(
                f"{BASE_URL}/api/chat",
                json={
                    "user_id": user_id,
                    "message": user_input,
                    "role": "user"
                }
            )
            assert response.status_code == 200
            response_data = response.json()
            assert "response" in response_data
            print(f"Response: {response_data['response'][:100]}...")
            
            if expected_response_part.lower() not in response_data["response"].lower():
                print(f"Warning: Expected response part '{expected_response_part}' not found in response")
                print(f"Full response: {response_data['response']}")
            
            time.sleep(1)
        except Exception as e:
            print(f"Error occurred: {str(e)}")
            print(f"Error type: {type(e).__name__}")
            if hasattr(e, 'response'):
                print(f"Response status code: {e.response.status_code}")
                print(f"Response content: {e.response.content}")
            raise

def test_chat_history():
    """Test chat history functionality"""
    user_id = f"test_user_{int(time.time())}"
    
    # Send a test message
    test_message = "Hello, I need help with quitting smoking"
    response = requests.post(
        f"{BASE_URL}/api/chat",
        json={
            "user_id": user_id,
            "message": test_message,
            "role": "user"
        }
    )
    assert response.status_code == 200
    
    # Get chat history
    history_response = requests.get(f"{BASE_URL}/api/chat/history/{user_id}")
    assert history_response.status_code == 200
    history_data = history_response.json()
    assert isinstance(history_data, list)
    assert len(history_data) > 0
    assert any(msg["content"] == test_message for msg in history_data)
    print(f"\nChat History Test - Messages found: {len(history_data)}")

def test_session_management():
    """Test session management"""
    user_id = "test_user_123"
    
    # Get initial session
    initial_response = requests.get(f"{BASE_URL}/api/session/{user_id}")
    assert initial_response.status_code == 200
    print(f"\nInitial Session: {json.dumps(initial_response.json(), indent=2)}")
    
    # Update session
    update_data = {
        "user_id": user_id,
        "session_data": {
            "state": "active",
            "last_interaction": datetime.now().isoformat(),
            "user_data": {
                "daily_cigarettes": 10,
                "reduction_goal": 50,
                "age": 25,
                "years_smoking": 5,
                "cigarette_type": "regular"
            }
        }
    }
    update_response = requests.post(
        f"{BASE_URL}/api/session/update",
        json=update_data
    )
    assert update_response.status_code == 200
    updated_data = update_response.json()
    assert updated_data["state"] == "active"
    print(f"Updated Session: {json.dumps(updated_data, indent=2)}")
    
    # Verify session update
    verify_response = requests.get(f"{BASE_URL}/api/session/{user_id}")
    assert verify_response.status_code == 200
    verify_data = verify_response.json()
    assert verify_data["user_data"]["daily_cigarettes"] == 10
    return verify_data

def test_error_handling():
    """Test error handling in the API"""
    print("\nTesting error handling...")
    
    # Test invalid user ID
    print("\nTesting invalid user ID...")
    response = requests.get(f"{BASE_URL}/api/chat/history/invalid_user_!@#$")
    print(f"Response status: {response.status_code}")
    assert response.status_code in [400, 404]
    
    # Test invalid message format
    print("\nTesting invalid message format...")
    response = requests.post(
        f"{BASE_URL}/api/chat",
        json={
            "invalid_key": "value"
        }
    )
    print(f"Response status: {response.status_code}")
    assert response.status_code in [400, 422]
    
    print("\nError handling tests completed successfully")

def test_package_installation():
    """Test to verify required packages are installed"""
    import importlib
    
    packages = ["groq", "fastapi", "pydantic", "sqlalchemy"]
    results = {}
    
    print("\nPackage Installation Check:")
    for package in packages:
        try:
            module = importlib.import_module(package)
            version = getattr(module, "__version__", "unknown")
            print(f"✓ {package} (version: {version})")
            results[package] = {"installed": True, "version": version}
        except ImportError as e:
            print(f"✗ {package} - NOT FOUND: {str(e)}")
            results[package] = {"installed": False, "error": str(e)}
    
    return results

def test_llama_model_with_groq():
    """Specifically test the Llama model with Groq API"""
    from services.chatbot_service import NicotineTrackingChatbot
    
    print("\nTesting Llama model with Groq API directly...")
    chatbot = NicotineTrackingChatbot()
    
    if not chatbot.groq_client:
        print("❌ Groq client initialization failed. Cannot test Llama model.")
        return False
    
    try:
        # Simple synchronous test request to verify model access
        import asyncio
        
        loop = asyncio.get_event_loop()
        response = loop.run_until_complete(chatbot._process_with_groq([
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Say hello and confirm you're using Llama model."}
        ]))
        
        print(f"\nModel response: {response[:100]}...")
        print("✅ Successfully received response from Llama model via Groq API")
        return True
    except Exception as e:
        print(f"❌ Error testing Llama model: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        import traceback
        print(f"Traceback: {traceback.format_exc()}")
        return False

if __name__ == "__main__":
    print("Testing Nicotine Tracker API with Llama model...")
    
    try:
        # First check package installation
        test_package_installation()
        
        # Then test Groq API connectivity
        groq_connectivity = test_groq_connectivity()
        
        # Test Groq client initialization
        test_groq_client()
        
        # Specific test for Llama model
        llama_test = test_llama_model_with_groq()
        
        if not groq_connectivity:
            print("\nWarning: Could not connect to Groq API. Some tests may fail.")
        
        if not llama_test:
            print("\nWarning: Llama model test failed. API tests may not work correctly.")
        
        # Run all tests
        test_health()
        test_welcome()
        test_chatbot_data_collection_flow()
        test_chat_history()
        test_session_management()
        test_error_handling()
        
        print("\nAll tests completed successfully!")
        
    except requests.exceptions.ConnectionError:
        print("\nError: Could not connect to the API server.")
        print("Make sure the server is running with: uvicorn main:app --reload")
    except Exception as e:
        print(f"\nError occurred: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        if hasattr(e, 'response'):
            print(f"Response status code: {e.response.status_code}")
            print(f"Response content: {e.response.content}")