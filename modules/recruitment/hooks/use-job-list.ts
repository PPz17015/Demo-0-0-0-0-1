"use client"

import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { mockJobs } from "@/lib/mock-data"
import type { Job } from "@/lib/types/recruitment"

interface UseJobListParams {
  department?: string
  location?: string
  searchQuery?: string
}

async function fetchJobs(): Promise<Job[]> {
  // Mock API call
  await new Promise((resolve) => setTimeout(resolve, 500))
  return mockJobs
}

export function useJobList({ department, location, searchQuery }: UseJobListParams = {}) {
  const {
    data: jobs = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesDepartment = !department || department === "all" || job.department === department
      const matchesLocation = !location || location === "all" || job.location === location
      const matchesSearch =
        !searchQuery ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesDepartment && matchesLocation && matchesSearch
    })
  }, [jobs, department, location, searchQuery])

  const departments = useMemo(() => {
    return [...new Set(jobs.map((job) => job.department))]
  }, [jobs])

  const locations = useMemo(() => {
    return [...new Set(jobs.map((job) => job.location))]
  }, [jobs])

  return {
    jobs: filteredJobs,
    allJobs: jobs,
    departments,
    locations,
    isLoading,
    error,
  }
}
