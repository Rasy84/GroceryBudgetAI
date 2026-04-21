"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface SpendingChartProps {
  data: { week: string; spending: number; budget: number }[];
}

const dollarFormatter = (value: number) => `$${value.toFixed(2)}`;

export default function SpendingChart({ data }: SpendingChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Weekly Spending Trend
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="week"
            stroke="#6b7280"
            fontSize={12}
            tick={{ fill: "#6b7280" }}
          />
          <YAxis
            stroke="#6b7280"
            fontSize={12}
            tick={{ fill: "#6b7280" }}
            tickFormatter={dollarFormatter}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
            }}
            formatter={(value) => [dollarFormatter(Number(value ?? 0)), ""]}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="spending"
            stroke="#22c55e"
            strokeWidth={2}
            dot={{ fill: "white", stroke: "#22c55e", strokeWidth: 2 }}
            name="Spending"
          />
          <Line
            type="monotone"
            dataKey="budget"
            stroke="#ef4444"
            strokeDasharray="5 5"
            strokeWidth={2}
            dot={false}
            name="Budget"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
