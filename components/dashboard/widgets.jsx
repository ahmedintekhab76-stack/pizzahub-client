"use client";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";

const COLORS = ["#b92d18", "#f28c22", "#3f7a35", "#8a6a58", "#d9a33a"];

export function Stats({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map(([label, value]) => (
        <Card key={label} className="p-5">
          <p className="text-sm text-muted">{label}</p>
          <p className="mt-1 font-display text-3xl font-extrabold">{value}</p>
        </Card>
      ))}
    </div>
  );
}

// data looks like [{ _id: "pending", value: 3 }]
export function ChartCard({ title, data, type = "bar" }) {
  const rows = data.map((d) => ({ name: d._id, value: d.value }));
  return (
    <Card className="p-5">
      <h3 className="mb-3 text-lg font-bold">{title}</h3>
      {rows.length === 0 ? (
        <p className="py-20 text-center text-sm text-muted">No data yet</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          {type === "pie" ? (
            <PieChart>
              <Pie data={rows} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90}>
                {rows.map((row, i) => <Cell key={row.name} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          ) : (
            <BarChart data={rows}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis allowDecimals={false} fontSize={12} width={30} />
              <Tooltip />
              <Bar dataKey="value" fill="#b92d18" radius={[6, 6, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      )}
    </Card>
  );
}
