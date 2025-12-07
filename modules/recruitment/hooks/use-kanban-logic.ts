"use client"

import { useState, useCallback } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Candidate, KanbanStage, KanbanColumn } from "@/lib/types/recruitment"
import { mockKanbanColumns } from "@/lib/mock-data"
import { useGlobalStore } from "@/lib/stores/global-store"

async function updateCandidateStage(candidateId: string, newStage: KanbanStage): Promise<Candidate> {
  // Mock API call
  await new Promise((resolve) => setTimeout(resolve, 800))
  return {} as Candidate
}

export function useKanbanLogic() {
  const [columns, setColumns] = useState<KanbanColumn[]>(mockKanbanColumns)
  const queryClient = useQueryClient()
  const { addToast } = useGlobalStore()

  const mutation = useMutation({
    mutationFn: ({ candidateId, newStage }: { candidateId: string; newStage: KanbanStage }) =>
      updateCandidateStage(candidateId, newStage),
    onError: () => {
      // Revert on error
      setColumns(mockKanbanColumns)
      addToast("error", "Không thể cập nhật trạng thái ứng viên")
    },
    onSuccess: () => {
      addToast("success", "Đã cập nhật trạng thái ứng viên")
    },
  })

  const moveCandidate = useCallback(
    (candidateId: string, fromStage: KanbanStage, toStage: KanbanStage) => {
      if (fromStage === toStage) return

      // Optimistic update
      setColumns((prevColumns) => {
        const newColumns = prevColumns.map((col) => ({
          ...col,
          candidates: [...col.candidates],
        }))

        const fromColumn = newColumns.find((col) => col.id === fromStage)
        const toColumn = newColumns.find((col) => col.id === toStage)

        if (!fromColumn || !toColumn) return prevColumns

        const candidateIndex = fromColumn.candidates.findIndex((c) => c.id === candidateId)
        if (candidateIndex === -1) return prevColumns

        const [candidate] = fromColumn.candidates.splice(candidateIndex, 1)
        candidate.stage = toStage
        toColumn.candidates.push(candidate)

        return newColumns
      })

      // Call API
      mutation.mutate({ candidateId, newStage: toStage })
    },
    [mutation],
  )

  const getCandidatesByStage = useCallback(
    (stage: KanbanStage) => {
      return columns.find((col) => col.id === stage)?.candidates || []
    },
    [columns],
  )

  return {
    columns,
    moveCandidate,
    getCandidatesByStage,
    isUpdating: mutation.isPending,
  }
}
