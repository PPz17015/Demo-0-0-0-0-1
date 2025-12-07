"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Star } from "lucide-react"
import { useGlobalStore } from "@/lib/stores/global-store"

interface FeedbackTabProps {
  courseId: string
}

export default function FeedbackTab({ courseId }: FeedbackTabProps) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const { addToast } = useGlobalStore()

  const handleSubmit = () => {
    if (rating === 0) {
      addToast("warning", "Vui lòng chọn số sao đánh giá")
      return
    }
    addToast("success", "Cảm ơn bạn đã đánh giá khóa học!")
    setRating(0)
    setFeedback("")
  }

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-medium mb-3">Đánh giá khóa học</h4>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-1"
            >
              <Star
                className={`w-8 h-8 transition-colors ${
                  star <= (hoverRating || rating) ? "fill-status-warning text-status-warning" : "text-muted-foreground"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-medium mb-3">Nhận xét của bạn</h4>
        <Textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Chia sẻ trải nghiệm học tập của bạn..."
          rows={4}
        />
      </div>

      <Button onClick={handleSubmit} className="bg-primary-navy hover:bg-primary-navy/90">
        Gửi đánh giá
      </Button>

      <div className="border-t pt-6">
        <h4 className="font-medium mb-4">Đánh giá từ học viên khác</h4>
        <div className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= 5 ? "fill-status-warning text-status-warning" : "text-muted-foreground"}`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">Trần Minh H.</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Khóa học rất bổ ích, giảng viên giảng dễ hiểu và có nhiều ví dụ thực tế.
            </p>
          </div>
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">
                {[1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= 4 ? "fill-status-warning text-status-warning" : "text-muted-foreground"}`}
                  />
                ))}
                <Star className="w-4 h-4 text-muted-foreground" />
              </div>
              <span className="text-sm font-medium">Nguyễn Thị L.</span>
            </div>
            <p className="text-sm text-muted-foreground">Nội dung khóa học tốt, nên bổ sung thêm bài tập thực hành.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
