import { JobList } from "@/modules/recruitment/components/job-list"

export default function JobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-navy">Quản lý việc làm</h1>
        <p className="text-muted-foreground">Danh sách các vị trí đang tuyển dụng</p>
      </div>

      <JobList />
    </div>
  )
}
