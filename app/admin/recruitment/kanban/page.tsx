import { KanbanBoard } from "@/modules/recruitment/components/kanban-board"

export default function KanbanPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-navy">Kanban Board</h1>
        <p className="text-muted-foreground">Quản lý quy trình tuyển dụng ứng viên</p>
      </div>

      <KanbanBoard />
    </div>
  )
}
