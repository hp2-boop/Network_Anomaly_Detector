import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function SeverityBarChart({ stats }) {

  const data = [

    {
      name: "High",
      value: stats.port_scans || 0
    },

    {
      name: "Medium",
      value: stats.traffic_spikes || 0
    },

    {
      name: "Low",
      value: stats.suspicious_ports || 0
    }
  ];

  return (

    <div
      style={{
        background: "#1f1f1f",
        padding: "20px",
        borderRadius: "10px"
      }}
    >

      <h2>Severity Levels</h2>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="value" fill="#1890ff" />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}