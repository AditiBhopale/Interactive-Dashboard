import React from "react";
import StatsCard from "./StatsCard";
import { FaRupeeSign, FaShoppingCart, FaChartLine } from "react-icons/fa";

export default function StatsRow({ data = [], isLoading }) {
  const totalRevenue = data.reduce((s, r) => s + (r.revenue || 0), 0);
  const totalOrders = data.length;
  const avgOrder = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;

  // Define the cards you want to show
  const stats = [
    { title: "Revenue", value: totalRevenue, prefix: "₹", icon: FaRupeeSign },
    { title: "Orders", value: totalOrders, icon: FaShoppingCart },
    { title: "Avg Order", value: avgOrder, prefix: "₹", icon: FaChartLine },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
      {stats.map((stat, idx) => (
        <StatsCard
          key={idx}
          title={stat.title}
          value={stat.value}
          prefix={stat.prefix}
          icon={stat.icon}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}
