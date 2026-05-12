# sniffer.py

from scapy.all import sniff
from scapy.layers.inet import IP, TCP, UDP, ICMP
from datetime import datetime
import json
from ids import analyze_packet




# -----------------------------
# Protocol Mapping
# -----------------------------
protocol_map = {
    1: "ICMP",
    6: "TCP",
    17: "UDP"
}

# -----------------------------
# Packet Processing Function
# -----------------------------
def process_packet(packet):

    # Check if packet contains IP layer
    if packet.haslayer(IP):

        packet_data = {

            "timestamp": str(datetime.now()),

            "src_ip": packet[IP].src,
            "dst_ip": packet[IP].dst,

            "protocol": protocol_map.get(
                packet[IP].proto,
                "OTHER"
            ),

            "packet_size": len(packet)
        }

        # -----------------------------
        # TCP Packet
        # -----------------------------
        if packet.haslayer(TCP):

            packet_data["transport"] = "TCP"

            packet_data["src_port"] = packet[TCP].sport
            packet_data["dst_port"] = packet[TCP].dport

            packet_data["flags"] = str(packet[TCP].flags)

        # -----------------------------
        # UDP Packet
        # -----------------------------
        elif packet.haslayer(UDP):

            packet_data["transport"] = "UDP"

            packet_data["src_port"] = packet[UDP].sport
            packet_data["dst_port"] = packet[UDP].dport

        # -----------------------------
        # ICMP Packet
        # -----------------------------
        elif packet.haslayer(ICMP):

            packet_data["transport"] = "ICMP"

        # -----------------------------
        # Print Packet Data
        # -----------------------------
        print(json.dumps(packet_data, indent=4))

        # -----------------------------
        # Save Logs to File
        # -----------------------------
        with open("logs.txt", "a") as file:
            file.write(json.dumps(packet_data) + "\n")
            
        # Send packet to IDS engine
        analyze_packet(packet_data)


# -----------------------------
# Start Packet Sniffing
# -----------------------------
def main():
    print("=" * 50)
    print(" Network Traffic Sniffer Started ")
    print("=" * 50)

    # Filter Examples:
    # filter="tcp"
    # filter="udp"
    # filter="icmp"

    sniff(
        prn=process_packet,
        store=False
    )


if __name__ == "__main__":
    main()

