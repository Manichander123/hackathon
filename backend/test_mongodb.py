from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

try:
    client = MongoClient(os.getenv('MONGO_URI', 'mongodb://localhost:27017/smartgoal'))
    db = client.smartgoal
    db.command('ping')
    print("[OK] MongoDB connection successful!")
    print(f"Database: {db.name}")
    print(f"Collections: {db.list_collection_names()}")
except Exception as e:
    print(f"[ERROR] MongoDB connection failed: {e}")
    print("\nPlease start MongoDB or use MongoDB Atlas.")
    print("See SETUP_MONGODB.md for instructions.")
