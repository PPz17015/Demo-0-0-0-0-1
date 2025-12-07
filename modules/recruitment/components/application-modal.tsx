"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useGlobalStore } from "@/lib/stores/global-store"
import { Upload, X } from "lucide-react"

const applicationSchema = z.object({
  fullName: z.string().min(2, "Họ tên phải có ít nhất 2 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().regex(/^(0|\+84)[0-9]{9,10}$/, "Số điện thoại VN không hợp lệ"),
  coverLetter: z.string().optional(),
})

type ApplicationFormData = z.infer<typeof applicationSchema>

interface ApplicationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  jobTitle: string
  jobId: string
}

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]

export function ApplicationModal({ open, onOpenChange, jobTitle, jobId }: ApplicationModalProps) {
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const { setLoading, addToast } = useGlobalStore()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    setFileError(null)

    if (!selectedFile) {
      setFile(null)
      return
    }

    if (!ACCEPTED_FILE_TYPES.includes(selectedFile.type)) {
      setFileError("Chỉ chấp nhận file PDF hoặc DOCX")
      return
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setFileError("File không được vượt quá 5MB")
      return
    }

    setFile(selectedFile)
  }

  const onSubmit = async (data: ApplicationFormData) => {
    if (!file) {
      setFileError("Vui lòng tải lên CV")
      return
    }

    setLoading(true)

    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setLoading(false)
    addToast("success", "Nộp đơn thành công! Chúng tôi sẽ liên hệ bạn sớm.")
    onOpenChange(false)
    reset()
    setFile(null)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Ứng tuyển: {jobTitle}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Họ và tên *</Label>
            <Input id="fullName" placeholder="Nguyễn Văn A" {...register("fullName")} />
            {errors.fullName && <p className="text-sm text-status-danger">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" type="email" placeholder="email@example.com" {...register("email")} />
            {errors.email && <p className="text-sm text-status-danger">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Số điện thoại *</Label>
            <Input id="phone" placeholder="0901234567" {...register("phone")} />
            {errors.phone && <p className="text-sm text-status-danger">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="resume">CV/Resume * (PDF, DOCX - Max 5MB)</Label>
            <div className="border-2 border-dashed rounded-lg p-4 text-center">
              {file ? (
                <div className="flex items-center justify-between bg-muted p-2 rounded">
                  <span className="text-sm truncate">{file.name}</span>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setFile(null)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <label className="cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">Click để tải file lên</p>
                  <input type="file" className="hidden" accept=".pdf,.docx" onChange={handleFileChange} />
                </label>
              )}
            </div>
            {fileError && <p className="text-sm text-status-danger">{fileError}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="coverLetter">Thư xin việc (Tùy chọn)</Label>
            <Textarea
              id="coverLetter"
              placeholder="Giới thiệu về bản thân và lý do ứng tuyển..."
              rows={4}
              {...register("coverLetter")}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button type="submit" className="bg-secondary-teal hover:bg-secondary-teal/90">
              Nộp đơn
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
