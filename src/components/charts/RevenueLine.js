import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import { motion } from "framer-motion";

export default function RevenueLine({ data = [], isLoading }) {
  if (isLoading) {
    return <div className="h-64 skeleton" />;
  }

  const map = {};
  data.forEach(d => {
    map[d.date] = (map[d.date] || 0) + (d.revenue || 0);
  });
  const chartData = Object.keys(map)
    .sort()
    .map(date => ({ date, revenue: map[date] }));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h3 className="text-lg font-semibold mb-2">Revenue over time</h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <CartesianGrid stroke="#2a2a2a" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#7c3aed"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              isAnimationActive
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
