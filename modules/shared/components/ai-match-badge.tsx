import React from "react"

interface AIMatchBadgeProps {
  score: number
}

export const AIMatchBadge = React.memo(function AIMatchBadge({ score }: AIMatchBadgeProps) {
  const getColorClass = () => {
    if (score >= 80) return "bg-status-success text-white"
    if (score >= 50) return "bg-status-warning text-white"
    return "bg-status-danger text-white"
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getColorClass()}`}>
      AI: {score}%
    </span>
  )
})
