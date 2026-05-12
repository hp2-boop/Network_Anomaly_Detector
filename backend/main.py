from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import alerts_collection
from fastapi import WebSocket
from typing import List

connected_clients: List[WebSocket] = []

app = FastAPI()

# Allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home route
@app.get("/")
def home():

    return {
        "message": "Backend Running"
    }

# Get latest alerts
@app.get("/alerts")
def get_alerts():

    alerts = list(
        alerts_collection.find({}, {"_id": 0})
    )

    return {
        "data": alerts
    }

# Statistics
@app.get("/stats")
def get_stats():

    total = alerts_collection.count_documents({})

    port_scans = alerts_collection.count_documents({
        "type": "Port Scan"
    })

    traffic_spikes = alerts_collection.count_documents({
        "type": "Traffic Spike"
    })

    suspicious_ports = alerts_collection.count_documents({
        "type": "Suspicious Port Access"
    })

    return {
        "total_alerts": total,
        "port_scans": port_scans,
        "traffic_spikes": traffic_spikes,
        "suspicious_ports": suspicious_ports
    }

async def broadcast_alert(alert):

    disconnected = []

    for client in connected_clients:

        try:

            await client.send_json(alert)

        except:

            disconnected.append(client)

    for client in disconnected:

        connected_clients.remove(client)

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):

    await websocket.accept()

    connected_clients.append(websocket)

    print("Client connected")

    try:

        while True:

            await websocket.receive_text()

    except:

        connected_clients.remove(websocket)

        print("Client disconnected")