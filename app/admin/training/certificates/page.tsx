import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Download, Calendar } from "lucide-react"

const certificates = [
  {
    id: "1",
    courseName: "TypeScript Fundamentals",
    issuedAt: "15/01/2024",
    expiresAt: null,
    status: "active",
  },
  {
    id: "2",
    courseName: "React Advanced Patterns",
    issuedAt: "10/12/2023",
    expiresAt: "10/12/2024",
    status: "active",
  },
  {
    id: "3",
    courseName: "An toàn thông tin cơ bản",
    issuedAt: "01/06/2023",
    expiresAt: "01/06/2024",
    status: "expired",
  },
]

export default function CertificatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-navy">Chứng chỉ của tôi</h1>
        <p className="text-muted-foreground">Quản lý các chứng chỉ đã đạt được</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certificates.map((cert) => (
          <Card key={cert.id} className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${cert.status === "active" ? "bg-status-success" : "bg-gray-400"}`}>
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-primary-navy mb-1">{cert.courseName}</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Cấp: {cert.issuedAt}
                    </p>
                    {cert.expiresAt && (
                      <p className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Hết hạn: {cert.expiresAt}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <Badge className={cert.status === "active" ? "bg-status-success" : "bg-status-danger"}>
                      {cert.status === "active" ? "Còn hiệu lực" : "Hết hạn"}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
