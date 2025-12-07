"use client"

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"

const data = [
  { name: "Ứng tuyển", value: 150, fill: "#64748b" },
  { name: "Sàng lọc", value: 85, fill: "#f59e0b" },
  { name: "Phỏng vấn", value: 45, fill: "#0ea5e9" },
  { name: "Đề xuất", value: 20, fill: "#8b5cf6" },
  { name: "Tuyển dụng", value: 12, fill: "#22c55e" },
]

export default function RecruitmentFunnelChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical">
        <XAxis type="number" />
        <YAxis type="category" dataKey="name" width={80} />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        />
        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
