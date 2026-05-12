# database.py

from pymongo import MongoClient
import certifi



MONGO_URI = "mongodb+srv://harshapathum250_db_user:7JwrVW6T2EcYk9VU@cluster0.warkjth.mongodb.net/?appName=Cluster0"

client = MongoClient(
    MONGO_URI,
    tlsCAFile=certifi.where()
)

db = client["network_security"]

alerts_collection = db["alerts"]
traffic_collection = db["traffic"]

print("✅ Connected to MongoDB Atlas")