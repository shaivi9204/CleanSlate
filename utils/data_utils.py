import json
import os

def save_user_data(user_id, data, directory="data/user_data"):
    # Save user data to file
    os.makedirs(directory, exist_ok=True)
    file_path = os.path.join(directory, f"{user_id}.json")
    with open(file_path, 'w') as f:
        json.dump(data, f)

def load_user_data(user_id, directory="data/user_data"):
    # Load user data from file
    file_path = os.path.join(directory, f"{user_id}.json")
    if os.path.exists(file_path):
        with open(file_path, 'r') as f:
            return json.load(f)
    return None