import React from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend
} from "recharts";
import { motion } from "framer-motion";

const COLORS = ["#7c3aed", "#06b6d4", "#f59e0b", "#ef4444", "#10b981"];

export default function CategoryDonut({ data = [], onSelect, isLoading }) {
  if (isLoading) return <div className="h-56 skeleton" />;

  const counts = data.reduce((acc, r) => {
    acc[r.category] = (acc[r.category] || 0) + (r.revenue || 0);
    return acc;
  }, {});
  const chartData = Object.keys(counts).map((k, i) => ({
    name: k,
    value: counts[k],
    color: COLORS[i % COLORS.length]
  }));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h3 className="text-lg font-semibold mb-2">Category breakdown</h3>
      <div style={{ width: "100%", height: 240 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              onClick={(d) => onSelect(d.name)}
              isAnimationActive
            >
              {chartData.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
