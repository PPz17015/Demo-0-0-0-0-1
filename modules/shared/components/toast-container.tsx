"use client"

import { useEffect } from "react"
import { useGlobalStore } from "@/lib/stores/global-store"
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from "lucide-react"

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

const colorMap = {
  success: "bg-status-success",
  error: "bg-status-danger",
  warning: "bg-status-warning",
  info: "bg-secondary-teal",
}

export function ToastContainer() {
  const { toasts, removeToast } = useGlobalStore()

  useEffect(() => {
    toasts.forEach((toast) => {
      const timer = setTimeout(() => removeToast(toast.id), 5000)
      return () => clearTimeout(timer)
    })
  }, [toasts, removeToast])

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = iconMap[toast.type]
        return (
          <div
            key={toast.id}
            className={`${colorMap[toast.type]} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[300px] animate-in slide-in-from-right`}
          >
            <Icon className="w-5 h-5 shrink-0" />
            <p className="flex-1 text-sm">{toast.message}</p>
            <button onClick={() => removeToast(toast.id)} className="hover:opacity-70">
              <X className="w-4 h-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
