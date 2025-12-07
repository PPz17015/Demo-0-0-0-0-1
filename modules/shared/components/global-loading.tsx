"use client"

import { useGlobalStore } from "@/lib/stores/global-store"

export function GlobalLoading() {
  const isLoading = useGlobalStore((state) => state.isLoading)

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg p-6 flex flex-col items-center gap-4 shadow-lg">
        <div className="w-10 h-10 border-4 border-primary-navy border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-muted-foreground">Đang xử lý...</p>
      </div>
    </div>
  )
}
