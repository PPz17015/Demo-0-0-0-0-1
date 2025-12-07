"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CourseSyllabus } from "@/modules/training/components/course-syllabus"
import { mockCourses } from "@/lib/mock-data"
import { useGlobalStore } from "@/lib/stores/global-store"
import { ArrowLeft, Clock, User, BookOpen } from "lucide-react"

const categoryLabels = {
  "soft-skills": "Kỹ năng mềm",
  technical: "Kỹ thuật",
  compliance: "Tuân thủ",
}

export default function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const course = mockCourses.find((c) => c.id === resolvedParams.id)
  const [isEnrolled, setIsEnrolled] = useState(course?.enrolled || false)
  const { addToast } = useGlobalStore()

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Không tìm thấy khóa học</p>
        <Button variant="outline" className="mt-4 bg-transparent" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Button>
      </div>
    )
  }

  const handleEnroll = () => {
    setIsEnrolled(true)
    addToast("success", "Đăng ký khóa học thành công!")
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => router.back()}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Quay lại
      </Button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Course Info */}
        <div className="lg:col-span-1">
          <Card className="shadow-sm overflow-hidden sticky top-24">
            <div className="relative h-48">
              <Image src={course.thumbnail || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
            </div>
            <CardContent className="p-4 space-y-4">
              <Badge className="bg-secondary-teal/10 text-secondary-teal">{categoryLabels[course.category]}</Badge>
              <h1 className="text-xl font-bold text-primary-navy">{course.title}</h1>
              <p className="text-sm text-muted-foreground">{course.description}</p>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>{course.instructor}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.lessons.length} bài học</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Content */}
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <CourseSyllabus course={course} isEnrolled={isEnrolled} onEnroll={handleEnroll} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
