import { Badge } from "@/components/ui/badge"

export function CalendarLegend() {
  const statusTypes = [
    { status: "Agendada", color: "bg-blue-100 text-blue-800", count: 5 },
    { status: "Confirmada", color: "bg-green-100 text-green-800", count: 8 },
    { status: "Realizada", color: "bg-gray-100 text-gray-800", count: 12 },
    { status: "Cancelada", color: "bg-red-100 text-red-800", count: 2 },
  ]

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium">Status das Visitas</h4>
      {statusTypes.map(({ status, color, count }) => (
        <div key={status} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${color.split(" ")[0]}`} />
            <span className="text-sm">{status}</span>
          </div>
          <Badge variant="outline" className="text-xs">
            {count}
          </Badge>
        </div>
      ))}
    </div>
  )
}
