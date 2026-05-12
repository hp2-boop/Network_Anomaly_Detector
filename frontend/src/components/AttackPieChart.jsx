import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer
} from "recharts";

const COLORS = [
  "#ff4d4f",
  "#faad14",
  "#52c41a"
];

export default function AttackPieChart({ stats }) {

  const data = [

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

  return (

    <div
      style={{
        background: "#1f1f1f",
        padding: "20px",
        borderRadius: "10px"
      }}
    >

      <h2>Attack Distribution</h2>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
            label
          >

            {data.map((entry, index) => (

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
  );
}