import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AIMatchBadge } from "@/modules/shared/components/ai-match-badge"
import { mockCandidates } from "@/lib/mock-data"
import { Mail, Phone, FileText } from "lucide-react"

const stageLabels = {
  applied: "Ứng tuyển",
  screening: "Sàng lọc",
  interviewing: "Phỏng vấn",
  offered: "Đề xuất",
  hired: "Tuyển dụng",
}

const stageColors = {
  applied: "bg-gray-500",
  screening: "bg-status-warning",
  interviewing: "bg-secondary-teal",
  offered: "bg-purple-500",
  hired: "bg-status-success",
}

export default function CandidatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-navy">Danh sách ứng viên</h1>
        <p className="text-muted-foreground">Quản lý tất cả ứng viên trong hệ thống</p>
      </div>

      <div className="grid gap-4">
        {mockCandidates.map((candidate) => (
          <Card key={candidate.id} className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{candidate.name}</h3>
                    <AIMatchBadge score={candidate.aiMatchScore} />
                    <Badge className={`${stageColors[candidate.stage]} text-white`}>
                      {stageLabels[candidate.stage]}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-2">{candidate.position}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {candidate.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {candidate.phone}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-1" />
                    Xem CV
                  </Button>
                  <Button size="sm" className="bg-primary-navy hover:bg-primary-navy/90">
                    Chi tiết
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
