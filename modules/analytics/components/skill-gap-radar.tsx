"use client"

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer } from "recharts"

const data = [
  { skill: "React", current: 85, required: 90 },
  { skill: "TypeScript", current: 75, required: 85 },
  { skill: "Leadership", current: 60, required: 80 },
  { skill: "Communication", current: 70, required: 85 },
  { skill: "Problem Solving", current: 80, required: 85 },
  { skill: "Teamwork", current: 90, required: 85 },
]

export default function SkillGapRadar() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} />
        <Radar name="Hiện tại" dataKey="current" stroke="#1e3a8a" fill="#1e3a8a" fillOpacity={0.5} />
        <Radar name="Yêu cầu" dataKey="required" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
        <Legend />
      </RadarChart>
    </ResponsiveContainer>
  )
}
