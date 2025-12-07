"use client"

import { CourseCard } from "@/modules/training/components/course-card"
import { mockCourses } from "@/lib/mock-data"

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-navy">Danh sách khóa học</h1>
        <p className="text-muted-foreground">Tất cả các khóa học trong hệ thống</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
