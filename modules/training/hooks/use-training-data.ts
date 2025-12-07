"use client"

import { useQueries } from "@tanstack/react-query"
import { mockCourses, mockRecommendedCourses, mockTrainingStats } from "@/lib/mock-data"
import type { Course, TrainingStats } from "@/lib/types/training"

async function fetchOngoingCourses(): Promise<Course[]> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return mockCourses.filter((c) => c.enrolled && c.progress !== undefined && c.progress < 100)
}

async function fetchAvailableCourses(): Promise<Course[]> {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return mockCourses.filter((c) => !c.enrolled)
}

async function fetchTrainingStats(): Promise<TrainingStats> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return mockTrainingStats
}

async function fetchRecommendedCourses(): Promise<Course[]> {
  await new Promise((resolve) => setTimeout(resolve, 550))
  return mockRecommendedCourses
}

export function useTrainingData() {
  const results = useQueries({
    queries: [
      {
        queryKey: ["ongoingCourses"],
        queryFn: fetchOngoingCourses,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ["availableCourses"],
        queryFn: fetchAvailableCourses,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ["trainingStats"],
        queryFn: fetchTrainingStats,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ["recommendedCourses"],
        queryFn: fetchRecommendedCourses,
        staleTime: 5 * 60 * 1000,
      },
    ],
  })

  const [ongoingQuery, availableQuery, statsQuery, recommendedQuery] = results

  return {
    ongoingCourses: ongoingQuery.data || [],
    availableCourses: availableQuery.data || [],
    stats: statsQuery.data || { completedCourses: 0, totalHours: 0, certificates: 0 },
    recommendedCourses: recommendedQuery.data || [],
    isLoading: results.some((r) => r.isLoading),
    error: results.find((r) => r.error)?.error || null,
  }
}
