"use client"

import { useTrainingData } from "@/modules/training/hooks/use-training-data"
import { useTrainingStore } from "@/lib/stores/training-store"
import { StatsCard } from "@/modules/training/components/stats-card"
import { CourseCard } from "@/modules/training/components/course-card"
import { RecommendationSlider } from "@/modules/training/components/recommendation-slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { GraduationCap, Clock, Award, Search, Loader2 } from "lucide-react"
import { useMemo } from "react"

export default function TrainingDashboard() {
  const { ongoingCourses, availableCourses, stats, recommendedCourses, isLoading } = useTrainingData()
  const { category, searchQuery, setCategory, setSearchQuery } = useTrainingStore()

  const allCourses = useMemo(() => {
    return [...ongoingCourses, ...availableCourses]
  }, [ongoingCourses, availableCourses])

  const filteredCourses = useMemo(() => {
    return allCourses.filter((course) => {
      const matchesCategory = category === "all" || course.category === category
      const matchesSearch =
        !searchQuery ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [allCourses, category, searchQuery])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary-navy" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-navy">Đào tạo & Phát triển</h1>
        <p className="text-muted-foreground">Dashboard học tập cá nhân</p>
      </div>

      {/* Stats Overview */}
      <div className="grid sm:grid-cols-3 gap-4">
        <StatsCard
          title="Khóa học hoàn thành"
          value={stats.completedCourses}
          icon={GraduationCap}
          color="bg-status-success"
        />
        <StatsCard title="Giờ học" value={`${stats.totalHours}h`} icon={Clock} color="bg-secondary-teal" />
        <StatsCard title="Chứng chỉ" value={stats.certificates} icon={Award} color="bg-primary-navy" />
      </div>

      {/* AI Recommendations */}
      {recommendedCourses.length > 0 && <RecommendationSlider courses={recommendedCourses} />}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm khóa học..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={category} onValueChange={(v: typeof category) => setCategory(v)}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Danh mục" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả danh mục</SelectItem>
            <SelectItem value="soft-skills">Kỹ năng mềm</SelectItem>
            <SelectItem value="technical">Kỹ thuật</SelectItem>
            <SelectItem value="compliance">Tuân thủ</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Course Grid */}
      <div>
        <h2 className="text-lg font-semibold text-primary-navy mb-4">Khóa học ({filteredCourses.length})</h2>
        {filteredCourses.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">Không tìm thấy khóa học phù hợp</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
