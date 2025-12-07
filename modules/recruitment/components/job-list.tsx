"use client"

import type React from "react"

import { useState, useMemo, useCallback } from "react"
import { FixedSizeList as List } from "react-window"
import { useJobList } from "../hooks/use-job-list"
import { JobCard } from "./job-card"
import { ApplicationModal } from "./application-modal"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Loader2 } from "lucide-react"
import type { Job } from "@/lib/types/recruitment"

const USE_VIRTUALIZATION_THRESHOLD = 50

export function JobList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [department, setDepartment] = useState("all")
  const [location, setLocation] = useState("all")
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)

  const { jobs, departments, locations, isLoading } = useJobList({
    department,
    location,
    searchQuery,
  })

  const handleApply = useCallback(
    (jobId: string) => {
      const job = jobs.find((j) => j.id === jobId)
      if (job) {
        setSelectedJob(job)
        setModalOpen(true)
      }
    },
    [jobs],
  )

  const shouldVirtualize = jobs.length > USE_VIRTUALIZATION_THRESHOLD

  const JobRow = useMemo(
    () =>
      ({ index, style }: { index: number; style: React.CSSProperties }) => (
        <div style={style} className="p-2">
          <JobCard job={jobs[index]} onApply={handleApply} />
        </div>
      ),
    [jobs, handleApply],
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary-navy" />
      </div>
    )
  }

  return (
    <>
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm việc làm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={department} onValueChange={setDepartment}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Phòng ban" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả phòng ban</SelectItem>
            {departments.map((dept) => (
              <SelectItem key={dept} value={dept}>
                {dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Địa điểm" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả địa điểm</SelectItem>
            {locations.map((loc) => (
              <SelectItem key={loc} value={loc}>
                {loc}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Job List */}
      {jobs.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">Không tìm thấy việc làm phù hợp</div>
      ) : shouldVirtualize ? (
        <List height={600} itemCount={jobs.length} itemSize={250} width="100%">
          {JobRow}
        </List>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} onApply={handleApply} />
          ))}
        </div>
      )}

      {/* Application Modal */}
      {selectedJob && (
        <ApplicationModal
          open={modalOpen}
          onOpenChange={setModalOpen}
          jobTitle={selectedJob.title}
          jobId={selectedJob.id}
        />
      )}
    </>
  )
}
