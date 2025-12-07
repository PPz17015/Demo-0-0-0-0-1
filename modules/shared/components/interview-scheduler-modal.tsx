"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useGlobalStore } from "@/lib/stores/global-store"
import { Calendar, Clock } from "lucide-react"

interface InterviewSchedulerModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  candidateName: string
  candidateEmail: string
}

export function InterviewSchedulerModal({
  open,
  onOpenChange,
  candidateName,
  candidateEmail,
}: InterviewSchedulerModalProps) {
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [interviewType, setInterviewType] = useState("")
  const [notes, setNotes] = useState("")
  const { setLoading, addToast } = useGlobalStore()

  const today = new Date().toISOString().split("T")[0]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (date < today) {
      addToast("error", "Không thể chọn ngày trong quá khứ")
      return
    }

    setLoading(true)

    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setLoading(false)
    addToast("success", `Đã gửi lịch phỏng vấn đến ${candidateEmail}`)
    onOpenChange(false)

    // Reset form
    setDate("")
    setTime("")
    setInterviewType("")
    setNotes("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Đặt lịch phỏng vấn</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Ứng viên</Label>
            <Input value={candidateName} disabled className="bg-muted" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Ngày phỏng vấn</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={today}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Giờ phỏng vấn</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Hình thức</Label>
            <Select value={interviewType} onValueChange={setInterviewType} required>
              <SelectTrigger>
                <SelectValue placeholder="Chọn hình thức phỏng vấn" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="online">Online (Google Meet)</SelectItem>
                <SelectItem value="onsite">Trực tiếp tại văn phòng</SelectItem>
                <SelectItem value="phone">Qua điện thoại</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Ghi chú</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Nội dung phỏng vấn, người tham gia..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button type="submit" className="bg-primary-navy hover:bg-primary-navy/90">
              Gửi lịch hẹn
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
