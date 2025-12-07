"use client"

import React from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Banknote } from "lucide-react"
import type { Job } from "@/lib/types/recruitment"

interface JobCardProps {
  job: Job
  onApply: (jobId: string) => void
}

export const JobCard = React.memo(function JobCard({ job, onApply }: JobCardProps) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg text-primary-navy">{job.title}</CardTitle>
          <Badge variant="secondary" className="bg-secondary-teal/10 text-secondary-teal shrink-0">
            {job.type === "full-time" ? "Toàn thời gian" : job.type === "part-time" ? "Bán thời gian" : "Hợp đồng"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {job.department}
          </span>
          <span className="flex items-center gap-1">
            <Banknote className="w-4 h-4" />
            {job.salary}
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-primary-navy hover:bg-primary-navy/90" onClick={() => onApply(job.id)}>
          Ứng tuyển ngay
        </Button>
      </CardFooter>
    </Card>
  )
})
