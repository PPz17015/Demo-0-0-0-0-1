import { PublicLayout } from "@/components/layouts/public-layout"
import { JobList } from "@/modules/recruitment/components/job-list"
import { QueryProvider } from "@/components/providers/query-provider"
import { Briefcase } from "lucide-react"

export default function CareersPage() {
  return (
    <QueryProvider>
      <PublicLayout>
        {/* Hero */}
        <section className="bg-primary-navy text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <Briefcase className="w-12 h-12 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-4 text-balance">Cơ hội nghề nghiệp tại ERMS</h1>
            <p className="text-white/80 max-w-xl mx-auto text-pretty">
              Tham gia đội ngũ của chúng tôi và phát triển sự nghiệp của bạn trong môi trường làm việc năng động, sáng
              tạo.
            </p>
          </div>
        </section>

        {/* Job List */}
        <section className="container mx-auto px-4 py-12">
          <JobList />
        </section>
      </PublicLayout>
    </QueryProvider>
  )
}
