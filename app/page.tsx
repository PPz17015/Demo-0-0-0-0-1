import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, GraduationCap, BarChart3, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg-light">
      {/* Header */}
      <header className="bg-primary-navy text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">ERMS</h1>
            <nav className="flex gap-4">
              <Link href="/careers">
                <Button variant="ghost" className="text-white hover:bg-white/10">
                  Tuyển dụng
                </Button>
              </Link>
              <Link href="/admin">
                <Button variant="secondary" className="bg-secondary-teal hover:bg-secondary-teal/90">
                  Đăng nhập HR
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-primary-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-balance">Enterprise HR Management System</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto text-pretty">
            Hệ thống quản lý nhân sự toàn diện - Tuyển dụng thông minh & Đào tạo hiệu quả
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/careers">
              <Button size="lg" className="bg-secondary-teal hover:bg-secondary-teal/90">
                Xem việc làm
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                Portal HR
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-12 text-primary-navy">Các tính năng chính</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="shadow-sm">
              <CardHeader>
                <Briefcase className="w-10 h-10 text-secondary-teal mb-2" />
                <CardTitle>Tuyển dụng</CardTitle>
                <CardDescription>Quản lý quy trình tuyển dụng với Kanban Board thông minh</CardDescription>
              </CardHeader>
            </Card>
            <Card className="shadow-sm">
              <CardHeader>
                <GraduationCap className="w-10 h-10 text-secondary-teal mb-2" />
                <CardTitle>Đào tạo</CardTitle>
                <CardDescription>Hệ thống học tập trực tuyến với theo dõi tiến độ</CardDescription>
              </CardHeader>
            </Card>
            <Card className="shadow-sm">
              <CardHeader>
                <BarChart3 className="w-10 h-10 text-secondary-teal mb-2" />
                <CardTitle>Báo cáo</CardTitle>
                <CardDescription>Dashboard phân tích dữ liệu nhân sự chi tiết</CardDescription>
              </CardHeader>
            </Card>
            <Card className="shadow-sm">
              <CardHeader>
                <Users className="w-10 h-10 text-secondary-teal mb-2" />
                <CardTitle>AI Matching</CardTitle>
                <CardDescription>Đánh giá độ phù hợp ứng viên bằng AI</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
