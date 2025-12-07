export interface Job {
  id: string
  title: string
  department: string
  location: string
  type: "full-time" | "part-time" | "contract"
  salary: string
  description: string
  requirements: string[]
  createdAt: string
  status: "active" | "closed"
}

export interface Candidate {
  id: string
  name: string
  email: string
  phone: string
  position: string
  resumeUrl: string
  stage: KanbanStage
  aiMatchScore: number
  appliedAt: string
  notes?: string
}

export type KanbanStage = "applied" | "screening" | "interviewing" | "offered" | "hired"

export interface KanbanColumn {
  id: KanbanStage
  title: string
  candidates: Candidate[]
}

export interface JobApplication {
  fullName: string
  email: string
  phone: string
  resumeFile: File | null
  coverLetter?: string
  jobId: string
}
