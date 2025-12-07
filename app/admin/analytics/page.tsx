import { ChartsWrapper } from "@/modules/analytics/components/charts-wrapper"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-navy">Báo cáo & Phân tích</h1>
        <p className="text-muted-foreground">Thống kê chi tiết về tuyển dụng và đào tạo</p>
      </div>

      <ChartsWrapper />
    </div>
  )
}
