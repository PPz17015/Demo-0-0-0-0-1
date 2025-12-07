"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { GlobalLoading } from "@/modules/shared/components/global-loading"
import { ToastContainer } from "@/modules/shared/components/toast-container"
import {
  GraduationCap,
  BarChart3,
  Users,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  FileText,
  Kanban,
  BookOpen,
  Award,
  Menu,
  LogOut,
  Bell,
} from "lucide-react"

interface AdminLayoutProps {
  children: React.ReactNode
}

const menuGroups = [
  {
    title: "Tổng quan",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/analytics", label: "Báo cáo", icon: BarChart3 },
    ],
  },
  {
    title: "Tuyển dụng",
    items: [
      { href: "/admin/recruitment/jobs", label: "Việc làm", icon: FileText },
      { href: "/admin/recruitment/kanban", label: "Kanban", icon: Kanban },
      { href: "/admin/recruitment/candidates", label: "Ứng viên", icon: Users },
    ],
  },
  {
    title: "Đào tạo",
    items: [
      { href: "/admin/training", label: "Dashboard", icon: GraduationCap },
      { href: "/admin/training/courses", label: "Khóa học", icon: BookOpen },
      { href: "/admin/training/certificates", label: "Chứng chỉ", icon: Award },
    ],
  },
]

export function AdminLayout({ children }: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-bg-light">
      <GlobalLoading />
      <ToastContainer />

      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen bg-white border-r transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b">
          {!collapsed && (
            <Link href="/admin" className="text-xl font-bold text-primary-navy">
              ERMS
            </Link>
          )}
          <Button variant="ghost" size="icon" className="hidden lg:flex" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="p-2 space-y-6 overflow-y-auto h-[calc(100vh-4rem)]">
          {menuGroups.map((group) => (
            <div key={group.title}>
              {!collapsed && (
                <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {group.title}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        isActive ? "bg-primary-navy text-white" : "text-muted-foreground hover:bg-muted"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <item.icon className="w-5 h-5 shrink-0" />
                      {!collapsed && <span>{item.label}</span>}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />}

      {/* Main Content */}
      <div className={`transition-all duration-300 ${collapsed ? "lg:ml-16" : "lg:ml-64"}`}>
        {/* Header */}
        <header className="sticky top-0 z-20 h-16 bg-white border-b flex items-center justify-between px-4 lg:px-6">
          <div className="lg:hidden w-10" /> {/* Spacer for mobile menu button */}
          <h1 className="text-lg font-semibold text-primary-navy">Enterprise HR Management System</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-status-danger rounded-full" />
            </Button>
            <Button variant="ghost" size="icon">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
