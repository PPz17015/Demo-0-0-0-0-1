"use client"

import { useState, lazy, Suspense } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Circle, PlayCircle, FileText, HelpCircle, Loader2 } from "lucide-react"
import type { Course } from "@/lib/types/training"

// Lazy load Feedback tab content
const FeedbackTab = lazy(() => import("./feedback-tab"))

interface CourseSyllabusProps {
  course: Course
  isEnrolled: boolean
  onEnroll: () => void
}

const lessonIcons = {
  video: PlayCircle,
  document: FileText,
  quiz: HelpCircle,
}

export function CourseSyllabus({ course, isEnrolled, onEnroll }: CourseSyllabusProps) {
  const [activeTab, setActiveTab] = useState("syllabus")

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="syllabus">Nội dung</TabsTrigger>
        <TabsTrigger value="attendance">Điểm danh</TabsTrigger>
        <TabsTrigger value="feedback">Đánh giá</TabsTrigger>
      </TabsList>

      <TabsContent value="syllabus" className="mt-4">
        <div className="mb-4">
          {!isEnrolled ? (
            <Button onClick={onEnroll} className="bg-secondary-teal hover:bg-secondary-teal/90">
              Đăng ký khóa học
            </Button>
          ) : (
            <Button className="bg-primary-navy hover:bg-primary-navy/90">Bắt đầu học</Button>
          )}
        </div>

        <Accordion type="single" collapsible className="w-full">
          {course.lessons.map((lesson, index) => {
            const Icon = lessonIcons[lesson.type]
            return (
              <AccordionItem key={lesson.id} value={lesson.id}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3 text-left">
                    <span className="text-sm text-muted-foreground w-6">{index + 1}.</span>
                    {lesson.completed ? (
                      <CheckCircle className="w-5 h-5 text-status-success shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{lesson.title}</p>
                      <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      <Icon className="w-3 h-3 mr-1" />
                      {lesson.type === "video" ? "Video" : lesson.type === "document" ? "Tài liệu" : "Quiz"}
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pl-14 py-2">
                    <p className="text-sm text-muted-foreground mb-3">
                      Nội dung bài học {lesson.title.toLowerCase()}. Thời lượng: {lesson.duration}.
                    </p>
                    <Button size="sm" disabled={!isEnrolled} className="bg-primary-navy hover:bg-primary-navy/90">
                      {lesson.completed ? "Xem lại" : "Bắt đầu"}
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </TabsContent>

      <TabsContent value="attendance" className="mt-4">
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full font-mono text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Ngày</th>
                <th className="px-4 py-3 text-left font-medium">Trạng thái</th>
                <th className="px-4 py-3 text-left font-medium">Ghi chú</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="px-4 py-3">15/01/2024</td>
                <td className="px-4 py-3">
                  <Badge className="bg-status-success">Có mặt</Badge>
                </td>
                <td className="px-4 py-3 text-muted-foreground">-</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-3">16/01/2024</td>
                <td className="px-4 py-3">
                  <Badge className="bg-status-warning">Đi muộn</Badge>
                </td>
                <td className="px-4 py-3 text-muted-foreground">Muộn 15 phút</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-3">17/01/2024</td>
                <td className="px-4 py-3">
                  <Badge className="bg-status-success">Có mặt</Badge>
                </td>
                <td className="px-4 py-3 text-muted-foreground">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TabsContent>

      <TabsContent value="feedback" className="mt-4">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-primary-navy" />
            </div>
          }
        >
          <FeedbackTab courseId={course.id} />
        </Suspense>
      </TabsContent>
    </Tabs>
  )
}
