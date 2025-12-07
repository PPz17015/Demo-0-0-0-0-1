"use client"

import { lazy, Suspense } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

// Lazy load chart components
const RecruitmentFunnelChart = lazy(() => import("./recruitment-funnel-chart"))
const SkillGapRadar = lazy(() => import("./skill-gap-radar"))
const TrainingCompletionPie = lazy(() => import("./training-completion-pie"))

const ChartLoading = () => (
  <div className="flex items-center justify-center h-[300px]">
    <Loader2 className="w-8 h-8 animate-spin text-primary-navy" />
  </div>
)

export function ChartsWrapper() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="shadow-sm rounded-lg">
        <CardHeader>
          <CardTitle className="text-primary-navy">Phễu tuyển dụng</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<ChartLoading />}>
            <RecruitmentFunnelChart />
          </Suspense>
        </CardContent>
      </Card>

      <Card className="shadow-sm rounded-lg">
        <CardHeader>
          <CardTitle className="text-primary-navy">Skill Gap Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<ChartLoading />}>
            <SkillGapRadar />
          </Suspense>
        </CardContent>
      </Card>

      <Card className="shadow-sm rounded-lg lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-primary-navy">Tỷ lệ hoàn thành đào tạo</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<ChartLoading />}>
            <TrainingCompletionPie />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  )
}
