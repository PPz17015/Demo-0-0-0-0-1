import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, User } from "lucide-react"
import type { Course } from "@/lib/types/training"

interface CourseCardProps {
  course: Course
  showProgress?: boolean
}

const categoryLabels = {
  "soft-skills": "Kỹ năng mềm",
  technical: "Kỹ thuật",
  compliance: "Tuân thủ",
}

const categoryColors = {
  "soft-skills": "bg-purple-100 text-purple-700",
  technical: "bg-blue-100 text-blue-700",
  compliance: "bg-orange-100 text-orange-700",
}

export const CourseCard = React.memo(function CourseCard({ course, showProgress = true }: CourseCardProps) {
  return (
    <Card className="shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-40">
        <Image src={course.thumbnail || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
        <Badge className={`absolute top-2 left-2 ${categoryColors[course.category]}`}>
          {categoryLabels[course.category]}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-primary-navy mb-2 line-clamp-1">{course.title}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{course.description}</p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {course.instructor}
          </span>
        </div>
        {showProgress && course.enrolled && course.progress !== undefined && (
          <div className="mt-3">
            <div className="flex justify-between text-xs mb-1">
              <span>Tiến độ</span>
              <span>{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2" />
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link href={`/admin/training/courses/${course.id}`} className="w-full">
          <Button
            variant={course.enrolled ? "default" : "outline"}
            className={`w-full ${course.enrolled ? "bg-primary-navy hover:bg-primary-navy/90" : ""}`}
          >
            {course.enrolled ? "Tiếp tục học" : "Xem chi tiết"}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
})
