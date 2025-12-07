export interface Course {
  id: string
  title: string
  description: string
  category: "soft-skills" | "technical" | "compliance"
  duration: string
  instructor: string
  thumbnail: string
  progress?: number
  enrolled?: boolean
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  title: string
  duration: string
  completed: boolean
  type: "video" | "document" | "quiz"
}

export interface TrainingStats {
  completedCourses: number
  totalHours: number
  certificates: number
}

export interface Attendance {
  id: string
  date: string
  status: "present" | "absent" | "late"
  notes?: string
}

export interface Certificate {
  id: string
  courseId: string
  courseName: string
  issuedAt: string
  expiresAt?: string
}
