import React, { useMemo, useState } from "react";

export default function DataTable({ data = [], isLoading, search, setSearch }) {
  const [sortBy, setSortBy] = useState({ key: "date", dir: "desc" });

  const filtered = useMemo(() => {
    let out = [...data];
    if (search) {
      const q = search.toLowerCase();
      out = out.filter(
        r =>
          r.product.toLowerCase().includes(q) ||
          r.region.toLowerCase().includes(q)
      );
    }
    out.sort((a, b) => {
      const dir = sortBy.dir === "asc" ? 1 : -1;
      if (sortBy.key === "revenue") return dir * ((a.revenue || 0) - (b.revenue || 0));
      if (sortBy.key === "date") return dir * (new Date(a.date) - new Date(b.date));
      return 0;
    });
    return out;
  }, [data, sortBy, search]);

  if (isLoading) {
    return (
      <div className="grid gap-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-12 skeleton" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search product or region"
          className="bg-slate-800 px-3 py-2 rounded text-slate-100 w-64"
        />
        <div className="text-sm text-slate-400">
          Showing {filtered.length} records
        </div>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="text-slate-400 text-sm border-b border-slate-700">
            <th className="py-2">Product</th>
            <th className="py-2">Region</th>
            <th
              className="py-2 cursor-pointer"
              onClick={() =>
                setSortBy({
                  key: "date",
                  dir:
                    sortBy.key === "date" && sortBy.dir === "asc" ? "desc" : "asc"
                })
              }
            >
              Date
            </th>
            <th
              className="py-2 cursor-pointer"
              onClick={() =>
                setSortBy({
                  key: "revenue",
                  dir:
                    sortBy.key === "revenue" && sortBy.dir === "asc"
                      ? "desc"
                      : "asc"
                })
              }
            >
              Revenue
            </th>
            <th className="py-2">Units</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(row => (
            <tr
              key={row.id}
              className="border-b border-slate-800 hover:bg-slate-800"
            >
              <td className="py-2">{row.product}</td>
              <td className="py-2">{row.region}</td>
              <td className="py-2">{row.date}</td>
              <td className="py-2">₹{row.revenue.toLocaleString()}</td>
              <td className="py-2">{row.units}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
