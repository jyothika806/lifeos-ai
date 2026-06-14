from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import MongoClient
import os

class Database:
    client: AsyncIOMotorClient = None
    sync_client: MongoClient = None
    
    def connect(self):
        """Connect to MongoDB"""
        mongodb_uri = os.getenv("MONGODB_URI")
        if not mongodb_uri:
            print("Warning: MONGODB_URI not set. Using in-memory mode.")
            return
        
        self.client = AsyncIOMotorClient(mongodb_uri)
        self.sync_client = MongoClient(mongodb_uri)
        print("Connected to MongoDB")
    
    def close(self):
        """Close MongoDB connection"""
        if self.client:
            self.client.close()
        if self.sync_client:
            self.sync_client.close()
    
    def get_database(self):
        """Get database instance"""
        if not self.client:
            return None
        db_name = os.getenv("DB_NAME", "lifeos_ai")
        return self.client[db_name]
    
    def get_sync_database(self):
        """Get synchronous database instance"""
        if not self.sync_client:
            return None
        db_name = os.getenv("DB_NAME", "lifeos_ai")
        return self.sync_client[db_name]

database = Database()
