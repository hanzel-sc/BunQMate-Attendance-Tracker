import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { calculateSubjectStats } from "../utils/calculations";

const COLORS = ["#6366f1", "#10b981", "#f59e42", "#ef4444", "#60a5fa", "#eab308"];

export default function ChartDisplay({ subjects }) {
  const data =
    subjects
      .filter(s => s.name)
      .map((s, idx) => ({
        name: s.name,
        value:
          Number(s.totalClasses) > 0
            ? Math.round((Number(s.attended) / Number(s.totalClasses)) * 100)
            : 0
      }));

  if (data.length === 0) return null;

  return (
    <div className="chart-section">
      <h3 style={{textAlign: "center", marginBottom: 6}}>Attendance % per Subject</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={90}
          >
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={value => `${value}%`} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
