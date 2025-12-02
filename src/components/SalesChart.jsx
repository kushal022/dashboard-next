"use client";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Custom Tooltip component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const { revenue } = payload[0].payload;
    return (
      <div
        className="custom-tooltip bg-white text-gray-900 dark:bg-gray-800 dark:text-white p-2 rounded"
        style={{
          border: "1px solid #ccc",
          boxShadow: "0 0 10px rgba(0, 0, 0, 0.3)",
        }}
      >
        <p className="label">{`Month: ${label}`}</p>
        <p className="desc">{`Revenue: $${revenue.toFixed(2)}`}</p>
      </div>
    );
  }

  return null;
};

export default function SalesChart({ data }) {
  return (
    <div className="w-full h-64 text-white bg-white dark:bg-gray-900 p-4 rounded-xl shadow">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line type="monotone" dataKey="revenue" stroke="blue" strokeWidth={2} />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="month" />
          <YAxis dataKey="revenue" />
          <Tooltip content={<CustomTooltip />} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
