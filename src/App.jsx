import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchSales } from "./api";
import StatsRow from "./components/StatsRow";
import RevenueLine from "./components/charts/RevenueLine";
import CategoryDonut from "./components/charts/CategoryDonut";
import DataTable from "./components/DataTable";
import DateRangeFilter from "./components/DateRangeFilter";
import { motion } from "framer-motion";

function App() {
  const { data: sales = [], isLoading } = useQuery(["sales"], fetchSales);

  const [dateRange, setDateRange] = useState({ from: "", to: "" });
  const [categoryFilter, setCategoryFilter] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let out = [...sales];
    if (dateRange.from) {
      out = out.filter(s => new Date(s.date) >= new Date(dateRange.from));
    }
    if (dateRange.to) {
      out = out.filter(s => new Date(s.date) <= new Date(dateRange.to));
    }
    if (categoryFilter) out = out.filter(s => s.category === categoryFilter);
    if (search) {
      const q = search.toLowerCase();
      out = out.filter(
        s =>
          s.product.toLowerCase().includes(q) ||
          s.region.toLowerCase().includes(q)
      );
    }
    out.sort((a, b) => new Date(a.date) - new Date(b.date));
    return out;
  }, [sales, dateRange, categoryFilter, search]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
      <motion.h1
        className="text-2xl font-bold mb-4"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Interactive Dashboard
      </motion.h1>

      <DateRangeFilter onChange={setDateRange} />
      <StatsRow data={filtered} isLoading={isLoading} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 bg-slate-800 p-4 rounded-2xl shadow-lg">
          <RevenueLine data={filtered} isLoading={isLoading} />
        </div>

        <div className="bg-slate-800 p-4 rounded-2xl shadow-lg">
          <CategoryDonut
            data={filtered}
            isLoading={isLoading}
            onSelect={setCategoryFilter}
          />
        </div>
      </div>

      <div className="mt-6 bg-slate-800 p-4 rounded-2xl shadow-lg">
        <DataTable
          data={filtered}
          isLoading={isLoading}
          search={search}
          setSearch={setSearch}
        />
      </div>
    </div>
  );
}

export default App;
