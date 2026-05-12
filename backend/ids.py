# ids.py

from database import alerts_collection
from collections import defaultdict
import time
import asyncio
from main import broadcast_alert

# -----------------------------
# TRACKERS
# -----------------------------

# Track port scanning activity
port_scan_tracker = defaultdict(list)

# Track traffic volume
traffic_counter = defaultdict(int)

# Reset timer
last_reset = time.time()

# Suspicious ports
suspicious_ports = [23, 445, 3389]

# -----------------------------
# ALERT FUNCTION
# -----------------------------

def generate_alert(alert_type, src_ip, details):

    alert = {
        "type": alert_type,
        "source_ip": src_ip,
        "details": details,
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
    }

    print("\n🚨 ALERT DETECTED 🚨")
    print(alert)

    # -----------------------------
    # Save to MongoDB Atlas
    # -----------------------------
    try:
        alerts_collection.insert_one(alert)

        # Send real-time alert
        try:

            asyncio.create_task(
            broadcast_alert(alert)
        )

        except Exception as e:

            print(e)
    

        print("✅ Alert saved to MongoDB")

    except Exception as e:
        print("❌ MongoDB Error:")
        print(e)

    # -----------------------------
    # Save to alerts.txt
    # -----------------------------
    try:
        with open("alerts.txt", "a") as file:
            file.write(str(alert) + "\n")

        print("✅ Alert saved to alerts.txt")

    except Exception as e:
        print("❌ File Write Error:")
        print(e)


# -----------------------------
# PORT SCAN DETECTION
# -----------------------------

def detect_port_scan(src_ip, dst_port):

    current_time = time.time()

    # Store accessed ports
    port_scan_tracker[src_ip].append(
        (dst_port, current_time)
    )

    # Keep only recent ports
    recent_ports = [

        port

        for port, t in port_scan_tracker[src_ip]

        if current_time - t < 10
    ]

    # Detect many unique ports
    if len(set(recent_ports)) > 20:

        generate_alert(
            "Port Scan",
            src_ip,
            f"Scanning multiple ports: {len(set(recent_ports))}"
        )


# -----------------------------
# TRAFFIC SPIKE DETECTION
# -----------------------------

def detect_traffic_spike(src_ip):

    global last_reset

    traffic_counter[src_ip] += 1

    current_time = time.time()

    # Check traffic every second
    if current_time - last_reset >= 1:

        for ip, count in traffic_counter.items():

            if count > 100:

                generate_alert(
                    "Traffic Spike",
                    ip,
                    f"High traffic detected: {count} packets/sec"
                )

        # Reset counter
        traffic_counter.clear()

        last_reset = current_time


# -----------------------------
# SUSPICIOUS PORT DETECTION
# -----------------------------

def detect_suspicious_ports(src_ip, dst_port):

    if dst_port in suspicious_ports:

        generate_alert(
            "Suspicious Port Access",
            src_ip,
            f"Accessed suspicious port: {dst_port}"
        )


# -----------------------------
# MAIN IDS FUNCTION
# -----------------------------

def analyze_packet(packet_data):

    src_ip = packet_data.get("src_ip")

    dst_port = packet_data.get("dst_port")

    # Run detections
    if dst_port:

        detect_port_scan(src_ip, dst_port)

        detect_suspicious_ports(src_ip, dst_port)

    detect_traffic_spike(src_ip)

