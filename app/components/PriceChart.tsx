"use client";

import React from "react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function PriceChart({ data }) {
  const formatteData = data.map(([timestamp, price]) => {
    return {
      date: new Date(timestamp).toLocaleDateString(),
      price: price.toFixed(2),
    };
  });
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={formatteData}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="price" stroke="#06b6d4" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default PriceChart;
