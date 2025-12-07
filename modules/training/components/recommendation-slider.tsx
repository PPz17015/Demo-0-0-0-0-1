"use client"

import { useRef } from "react"
import { CourseCard } from "./course-card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import type { Course } from "@/lib/types/training"

interface RecommendationSliderProps {
  courses: Course[]
}

export function RecommendationSlider({ courses }: RecommendationSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="bg-gradient-to-r from-primary-navy/5 to-secondary-teal/5 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-primary-navy flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-secondary-teal" />
          Đề xuất cho bạn
          <span className="text-xs font-normal text-muted-foreground">(AI gợi ý dựa trên skill gap)</span>
        </h2>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={() => scroll("left")}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={() => scroll("right")}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {courses.map((course) => (
          <div key={course.id} className="flex-shrink-0 w-[300px] snap-start">
            <CourseCard course={course} showProgress={false} />
          </div>
        ))}
      </div>
    </div>
  )
}
