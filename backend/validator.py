import sys
import json
from pymongo import MongoClient
import os

def validate(username: str, password: str) -> dict:
    """Validate user credentials against MongoDB."""
    try:
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
        client = MongoClient(mongo_uri)
        db = client["train_booking"]
        collection = db["authentication"]
        
        user = collection.find_one({"username": username})
        
        if user and user.get("password") == password:
            return {
                "success": True, 
                "message": f"Welcome, {user['username']}!"
            }
        else:
            return {
                "success": False, 
                "message": "Invalid username or password"
            }
    except Exception as e:
        return {
            "success": False, 
            "message": f"Database error: {str(e)}"
        }
    finally:
        if 'client' in locals():
            client.close()

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(json.dumps({
            "success": False, 
            "message": "Invalid input parameters"
        }))
        sys.exit(1)

    username = sys.argv[1]
    password = sys.argv[2]

    result = validate(username, password)
    print(json.dumps(result))
