"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { AIMatchBadge } from "@/modules/shared/components/ai-match-badge"
import { User, Briefcase, GripVertical } from "lucide-react"
import type { Candidate } from "@/lib/types/recruitment"

interface CandidateCardProps {
  candidate: Candidate
  onScheduleInterview?: (candidate: Candidate) => void
  isDragging?: boolean
}

export const CandidateCard = React.memo(function CandidateCard({
  candidate,
  onScheduleInterview,
  isDragging,
}: CandidateCardProps) {
  return (
    <Card
      className={`shadow-sm cursor-grab active:cursor-grabbing transition-all ${
        isDragging ? "opacity-50 scale-105" : "hover:shadow-md"
      }`}
    >
      <CardContent className="p-3">
        <div className="flex items-start gap-2">
          <GripVertical className="w-4 h-4 text-muted-foreground mt-1 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h4 className="font-medium text-sm truncate flex items-center gap-1">
                <User className="w-3 h-3" />
                {candidate.name}
              </h4>
              <AIMatchBadge score={candidate.aiMatchScore} />
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 truncate">
              <Briefcase className="w-3 h-3" />
              {candidate.position}
            </p>
            {onScheduleInterview && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onScheduleInterview(candidate)
                }}
                className="mt-2 text-xs text-secondary-teal hover:underline"
              >
                Đặt lịch phỏng vấn
              </button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
})
