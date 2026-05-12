import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function TrafficChart({ alerts }) {

  // Group alerts by timestamp
  const chartData = alerts.map((alert, index) => ({
    name: index + 1,
    alerts: index + 1
  }));

  return (

    <div
      style={{
        background: "#1f1f1f",
        padding: "20px",
        borderRadius: "10px"
      }}
    >

      <h2>Traffic Analysis</h2>

      <ResponsiveContainer width="100%" height={300}>

        <LineChart data={chartData}>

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
  );
}