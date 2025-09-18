import React, { useState } from "react";

export default function DateRangeFilter({ onChange }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  function apply() {
    onChange({ from, to });
  }

  return (
    <div className="flex gap-2 items-end">
      <div>
        <label className="text-sm text-slate-300">From</label>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="block mt-1 bg-slate-800 p-2 rounded text-slate-100"
        />
      </div>
      <div>
        <label className="text-sm text-slate-300">To</label>
        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="block mt-1 bg-slate-800 p-2 rounded text-slate-100"
        />
      </div>
      <button
        onClick={apply}
        className="bg-accent px-4 py-2 rounded text-white bg-purple-600"
      >
        Apply
      </button>
      <button
        onClick={() => {
          setFrom("");
          setTo("");
          onChange({ from: "", to: "" });
        }}
        className="ml-2 px-3 py-2 border rounded text-slate-200 border-slate-600"
      >
        Reset
      </button>
    </div>
  );
}
