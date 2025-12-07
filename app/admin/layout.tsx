import type React from "react"
import { AdminLayout } from "@/components/layouts/admin-layout"
import { QueryProvider } from "@/components/providers/query-provider"

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <QueryProvider>
      <AdminLayout>{children}</AdminLayout>
    </QueryProvider>
  )
}
