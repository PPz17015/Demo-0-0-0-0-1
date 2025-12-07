import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Briefcase, GraduationCap, Award, TrendingUp, Clock } from "lucide-react"

const stats = [
  { title: "Tổng ứng viên", value: "156", icon: Users, change: "+12%", color: "bg-secondary-teal" },
  { title: "Vị trí đang tuyển", value: "8", icon: Briefcase, change: "+2", color: "bg-primary-navy" },
  { title: "Khóa học đang mở", value: "24", icon: GraduationCap, change: "+5", color: "bg-purple-500" },
  { title: "Chứng chỉ cấp", value: "89", icon: Award, change: "+18%", color: "bg-status-success" },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-navy">Dashboard</h1>
        <p className="text-muted-foreground">Tổng quan hệ thống quản lý nhân sự</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold text-primary-navy mt-1">{stat.value}</p>
                  <p className="text-xs text-status-success flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    {stat.change} so với tháng trước
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-primary-navy">Ứng viên mới</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Nguyễn Văn A", position: "Frontend Developer", time: "2 giờ trước" },
                { name: "Trần Thị B", position: "Product Manager", time: "5 giờ trước" },
                { name: "Lê Văn C", position: "UX Designer", time: "1 ngày trước" },
              ].map((candidate, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="font-medium">{candidate.name}</p>
                    <p className="text-sm text-muted-foreground">{candidate.position}</p>
                  </div>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {candidate.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-primary-navy">Khóa học phổ biến</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "React Advanced Patterns", enrolled: 45, completion: "78%" },
                { name: "Kỹ năng giao tiếp", enrolled: 62, completion: "85%" },
                { name: "TypeScript Fundamentals", enrolled: 38, completion: "92%" },
              ].map((course, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <p className="text-sm text-muted-foreground">{course.enrolled} học viên</p>
                  </div>
                  <span className="text-sm font-medium text-status-success">{course.completion}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
