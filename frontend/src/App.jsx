import { useEffect, useState } from "react";
import axios from "axios";

import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

function App() {

  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({});

 useEffect(() => {

  // Initial fetch
  fetchData();

  // WebSocket connection
  const ws = new WebSocket(
    "ws://127.0.0.1:8000/ws"
  );

  ws.onopen = () => {

    console.log("WebSocket Connected");

    ws.send("connected");

  };

  ws.onmessage = (event) => {

    const newAlert = JSON.parse(event.data);

    console.log("Live Alert:", newAlert);

    // Add new alert instantly
    setAlerts(prev => [newAlert, ...prev]);

    // Update stats instantly
    setStats(prev => ({

      ...prev,

      total_alerts: (prev.total_alerts || 0) + 1

    }));

  };

  ws.onclose = () => {

    console.log("WebSocket Disconnected");

  };

  return () => {

    ws.close();

  };

}, []);

  const fetchData = async () => {

    try {

      const alertsRes = await axios.get(
        "http://127.0.0.1:8000/alerts"
      );

      setAlerts(alertsRes.data.data);

      const statsRes = await axios.get(
        "http://127.0.0.1:8000/stats"
      );

      setStats(statsRes.data);

    }

    catch (err) {

      console.log(err);

    }
  };

  // -----------------------------
  // LINE CHART DATA
  // -----------------------------

  const lineData = alerts.map((alert, index) => ({
    name: index + 1,
    alerts: index + 1
  }));

  // -----------------------------
  // PIE CHART DATA
  // -----------------------------

  const pieData = [
    {
      name: "Port Scans",
      value: stats.port_scans || 0
    },
    {
      name: "Traffic Spikes",
      value: stats.traffic_spikes || 0
    },
    {
      name: "Suspicious Ports",
      value: stats.suspicious_ports || 0
    }
  ];

  const COLORS = ["#ff4d4f", "#faad14", "#00e676"];

  return (

    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}

      <div className="text-center mb-10">

        <h1 className="text-5xl font-bold mb-3">
          Network Security Dashboard
        </h1>

        <p className="text-gray-400">
          Real-Time IDS / IPS Monitoring System
        </p>

      </div>

      {/* TOP STATS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">

        <div className="bg-zinc-900 rounded-2xl p-6 border border-red-500">

          <h2 className="text-gray-300 text-xl">
            Total Alerts
          </h2>

          <p className="text-5xl font-bold mt-4 text-red-400">
            {stats.total_alerts || 0}
          </p>

        </div>

        <div className="bg-zinc-900 rounded-2xl p-6 border border-orange-500">

          <h2 className="text-gray-300 text-xl">
            Port Scans
          </h2>

          <p className="text-5xl font-bold mt-4 text-orange-400">
            {stats.port_scans || 0}
          </p>

        </div>

        <div className="bg-zinc-900 rounded-2xl p-6 border border-yellow-500">

          <h2 className="text-gray-300 text-xl">
            Traffic Spikes
          </h2>

          <p className="text-5xl font-bold mt-4 text-yellow-400">
            {stats.traffic_spikes || 0}
          </p>

        </div>

        <div className="bg-zinc-900 rounded-2xl p-6 border border-green-500">

          <h2 className="text-gray-300 text-xl">
            Suspicious Ports
          </h2>

          <p className="text-5xl font-bold mt-4 text-green-400">
            {stats.suspicious_ports || 0}
          </p>

        </div>

      </div>

      {/* SYSTEM HEALTH */}

      <div className="bg-zinc-900 rounded-2xl p-6 mb-8 border border-zinc-700">

        <h2 className="text-3xl font-semibold mb-6 text-center">
          System Health
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="bg-zinc-800 p-4 rounded-xl flex justify-between">

            <span>Backend API</span>

            <span className="text-green-400 font-bold">
              ONLINE
            </span>

          </div>

          <div className="bg-zinc-800 p-4 rounded-xl flex justify-between">

            <span>MongoDB Atlas</span>

            <span className="text-green-400 font-bold">
              CONNECTED
            </span>

          </div>

          <div className="bg-zinc-800 p-4 rounded-xl flex justify-between">

            <span>Packet Sniffer</span>

            <span className="text-green-400 font-bold">
              RUNNING
            </span>

          </div>

        </div>

      </div>

      {/* FILTER BAR */}

      <div className="bg-zinc-900 rounded-2xl p-6 mb-8 border border-zinc-700">

        <div className="flex flex-col md:flex-row gap-5">

          <input
            type="text"
            placeholder="Search IP Address"
            className="bg-zinc-800 px-4 py-4 rounded-xl outline-none w-full"
          />

          <select className="bg-zinc-800 px-4 py-4 rounded-xl">

            <option>All Alerts</option>
            <option>Port Scan</option>
            <option>Traffic Spike</option>
            <option>Suspicious Port</option>

          </select>

        </div>

      </div>

      {/* CHARTS */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

        {/* LINE CHART */}

        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">

          <h2 className="text-3xl font-semibold mb-6">
            Traffic Analysis
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <LineChart data={lineData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="alerts"
                stroke="#ff4d4f"
                strokeWidth={3}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        {/* PIE CHART */}

        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">

          <h2 className="text-3xl font-semibold mb-6">
            Attack Severity
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >

                {pieData.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* GLOBAL MAP PLACEHOLDER */}

      <div className="bg-zinc-900 rounded-2xl p-6 mb-8 border border-zinc-700">

        <h2 className="text-3xl font-semibold mb-6 text-center">
          Global Attack Map
        </h2>

        <div className="h-96 border border-dashed border-zinc-700 rounded-xl flex items-center justify-center text-gray-500">

          World Map Visualization Here

        </div>

      </div>

      {/* ALERTS TABLE */}

      <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700 overflow-x-auto">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-3xl font-semibold">
            Live Alerts
          </h2>

          <button className="bg-red-500 hover:bg-red-600 transition px-5 py-3 rounded-xl font-semibold">

            Export Report

          </button>

        </div>

        <table className="w-full text-left">

          <thead>

            <tr className="border-b border-zinc-700 text-gray-400">

              <th className="py-4">Severity</th>
              <th>Type</th>
              <th>Source IP</th>
              <th>Details</th>
              <th>Timestamp</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {alerts.map((alert, index) => (

              <tr
                key={index}
                className="border-b border-zinc-800 hover:bg-zinc-800"
              >

                <td className="py-5 font-bold">

                  {alert.type === "Port Scan" && (
                    <span className="text-red-400">
                      HIGH
                    </span>
                  )}

                  {alert.type === "Traffic Spike" && (
                    <span className="text-yellow-400">
                      MEDIUM
                    </span>
                  )}

                  {alert.type === "Suspicious Port Access" && (
                    <span className="text-orange-400">
                      LOW
                    </span>
                  )}

                </td>

                <td>{alert.type}</td>

                <td>{alert.source_ip}</td>

                <td>{alert.details}</td>

                <td>{alert.timestamp}</td>

                <td>

                  <button className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm">

                    Block IP

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;