import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GlobalLoading } from "@/modules/shared/components/global-loading"
import { ToastContainer } from "@/modules/shared/components/toast-container"

interface PublicLayoutProps {
  children: React.ReactNode
}

export function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen bg-bg-light">
      <GlobalLoading />
      <ToastContainer />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-primary-navy">
            ERMS Careers
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/careers">
              <Button variant="ghost">Việc làm</Button>
            </Link>
            <Link href="/admin">
              <Button className="bg-primary-navy hover:bg-primary-navy/90">Đăng nhập HR</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-primary-navy text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/80">© 2025 ERMS - Enterprise HR Management System</p>
        </div>
      </footer>
    </div>
  )
}
