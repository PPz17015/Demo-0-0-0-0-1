"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { useKanbanLogic } from "../hooks/use-kanban-logic"
import { CandidateCard } from "./candidate-card"
import { InterviewSchedulerModal } from "@/modules/shared/components/interview-scheduler-modal"
import { Badge } from "@/components/ui/badge"
import type { Candidate, KanbanStage } from "@/lib/types/recruitment"

const stageColors: Record<KanbanStage, string> = {
  applied: "bg-gray-500",
  screening: "bg-status-warning",
  interviewing: "bg-secondary-teal",
  offered: "bg-purple-500",
  hired: "bg-status-success",
}

export function KanbanBoard() {
  const { columns, moveCandidate } = useKanbanLogic()
  const [draggedCandidate, setDraggedCandidate] = useState<Candidate | null>(null)
  const [dragOverStage, setDragOverStage] = useState<KanbanStage | null>(null)
  const [schedulerOpen, setSchedulerOpen] = useState(false)
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)

  const handleDragStart = useCallback((candidate: Candidate) => {
    setDraggedCandidate(candidate)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent, stage: KanbanStage) => {
    e.preventDefault()
    setDragOverStage(stage)
  }, [])

  const handleDragLeave = useCallback(() => {
    setDragOverStage(null)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent, toStage: KanbanStage) => {
      e.preventDefault()
      if (draggedCandidate) {
        moveCandidate(draggedCandidate.id, draggedCandidate.stage, toStage)
      }
      setDraggedCandidate(null)
      setDragOverStage(null)
    },
    [draggedCandidate, moveCandidate],
  )

  const handleScheduleInterview = useCallback((candidate: Candidate) => {
    setSelectedCandidate(candidate)
    setSchedulerOpen(true)
  }, [])

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((column) => (
          <div
            key={column.id}
            className={`flex-shrink-0 w-72 bg-muted/50 rounded-lg p-3 transition-colors ${
              dragOverStage === column.id ? "ring-2 ring-secondary-teal" : ""
            }`}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${stageColors[column.id]}`} />
                {column.title}
              </h3>
              <Badge variant="secondary" className="text-xs">
                {column.candidates.length}
              </Badge>
            </div>
            <div className="space-y-2 min-h-[200px]">
              {column.candidates.map((candidate) => (
                <div key={candidate.id} draggable onDragStart={() => handleDragStart(candidate)}>
                  <CandidateCard
                    candidate={candidate}
                    isDragging={draggedCandidate?.id === candidate.id}
                    onScheduleInterview={column.id === "interviewing" ? handleScheduleInterview : undefined}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedCandidate && (
        <InterviewSchedulerModal
          open={schedulerOpen}
          onOpenChange={setSchedulerOpen}
          candidateName={selectedCandidate.name}
          candidateEmail={selectedCandidate.email}
        />
      )}
    </>
  )
}
