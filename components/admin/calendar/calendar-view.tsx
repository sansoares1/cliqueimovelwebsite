"use client"

import type React from "react"
import { useState, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "@/components/ui/use-toast"
import { ptBR } from "date-fns/locale"
import { format } from "date-fns"
import { ChevronLeft, ChevronRight, Clock, MapPin, User, Plus, Save } from "lucide-react"

interface Visit {
  id: number
  clientName: string
  clientPhone: string
  clientEmail: string
  propertyTitle: string
  propertyAddress: string
  date: string
  time: string
  endTime?: string
  status: "Agendada" | "Confirmada" | "Realizada" | "Cancelada"
  agent: string
  notes?: string
}

interface CalendarViewProps {
  visits: Visit[]
  onVisitUpdate?: (visitId: number, newDate: string, newTime: string) => void
  onVisitCreate?: (visit: Omit<Visit, "id">) => void
}

export function CalendarView({ visits, onVisitUpdate, onVisitCreate }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("week")
  const [draggedVisit, setDraggedVisit] = useState<Visit | null>(null)
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [createSlot, setCreateSlot] = useState<{ date: string; time: string } | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [newVisit, setNewVisit] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    propertyTitle: "",
    agent: "",
    notes: "",
    startTime: "09:00",
    endTime: "10:00",
  })

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case "Agendada":
        return "bg-blue-500 border-blue-600"
      case "Confirmada":
        return "bg-green-500 border-green-600"
      case "Realizada":
        return "bg-gray-500 border-gray-600"
      case "Cancelada":
        return "bg-red-500 border-red-600"
      default:
        return "bg-gray-500 border-gray-600"
    }
  }, [])

  const getWeekDates = useCallback((date: Date) => {
    const week = []
    const startOfWeek = new Date(date)
    const day = startOfWeek.getDay()
    const diff = startOfWeek.getDate() - day

    startOfWeek.setDate(diff)

    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek)
      day.setDate(startOfWeek.getDate() + i)
      week.push(day)
    }
    return week
  }, [])

  const getMonthDates = useCallback((date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    const endDate = new Date(lastDay)

    // Adjust to show full weeks
    startDate.setDate(startDate.getDate() - startDate.getDay())
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay()))

    const dates = []
    const current = new Date(startDate)

    while (current <= endDate) {
      dates.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }

    return dates
  }, [])

  const getVisitsForDate = useCallback(
    (date: Date) => {
      const dateStr = date.toISOString().split("T")[0]
      return visits.filter((visit) => visit.date === dateStr)
    },
    [visits],
  )

  const timeSlots = useMemo(() => {
    const slots = []
    for (let hour = 8; hour < 20; hour++) {
      slots.push(`${hour.toString().padStart(2, "0")}:00`)
      slots.push(`${hour.toString().padStart(2, "0")}:30`)
    }
    return slots
  }, [])

  const handleDragStart = useCallback((e: React.DragEvent, visit: Visit) => {
    setDraggedVisit(visit)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/plain", visit.id.toString())
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }, [])

  const handleDrop = useCallback(
    async (e: React.DragEvent, date: Date, time?: string) => {
      e.preventDefault()
      if (draggedVisit && onVisitUpdate) {
        const newDate = date.toISOString().split("T")[0]
        const newTime = time || draggedVisit.time

        try {
          await onVisitUpdate(draggedVisit.id, newDate, newTime)
          toast({
            title: "Visita reagendada",
            description: `Visita de ${draggedVisit.clientName} reagendada para ${new Date(newDate).toLocaleDateString("pt-BR")} às ${newTime}`,
          })
        } catch (error) {
          toast({
            title: "Erro ao reagendar",
            description: "Não foi possível reagendar a visita. Tente novamente.",
            variant: "destructive",
          })
        }

        setDraggedVisit(null)
      }
    },
    [draggedVisit, onVisitUpdate],
  )

  const handleSlotClick = useCallback((date: Date, time?: string) => {
    const dateStr = date.toISOString().split("T")[0]
    const timeStr = time || "09:00"
    setCreateSlot({ date: dateStr, time: timeStr })
    setNewVisit((prev) => ({
      ...prev,
      startTime: timeStr,
      endTime: timeStr
        .split(":")
        .map((part, index) => (index === 0 ? String(Number.parseInt(part) + 1).padStart(2, "0") : part))
        .join(":"),
    }))
    setShowCreateDialog(true)
  }, [])

  const calculateDuration = useCallback((startTime: string, endTime?: string) => {
    if (!endTime) return 60 // Default 1 hour
    const [startHour, startMin] = startTime.split(":").map(Number)
    const [endHour, endMin] = endTime.split(":").map(Number)
    const startMinutes = startHour * 60 + startMin
    const endMinutes = endHour * 60 + endMin
    return endMinutes - startMinutes
  }, [])

  const getSlotHeight = useCallback((duration: number) => {
    // Each 30-min slot = 64px, so 1 min = 64/30 = 2.133px
    return Math.max(32, (duration / 30) * 64)
  }, [])

  const handleCreateVisit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      if (!createSlot || !onVisitCreate) return

      setIsLoading(true)

      try {
        const visitData: Omit<Visit, "id"> = {
          clientName: newVisit.clientName,
          clientPhone: newVisit.clientPhone,
          clientEmail: newVisit.clientEmail,
          propertyTitle: newVisit.propertyTitle,
          propertyAddress: "", // This would come from property selection
          date: createSlot.date,
          time: newVisit.startTime,
          endTime: newVisit.endTime,
          status: "Agendada",
          agent: newVisit.agent,
          notes: newVisit.notes,
        }

        await onVisitCreate(visitData)

        toast({
          title: "Visita agendada",
          description: `Visita agendada para ${newVisit.clientName} em ${new Date(createSlot.date).toLocaleDateString("pt-BR")} às ${newVisit.startTime}`,
        })

        setShowCreateDialog(false)
        setCreateSlot(null)
        setNewVisit({
          clientName: "",
          clientPhone: "",
          clientEmail: "",
          propertyTitle: "",
          agent: "",
          notes: "",
          startTime: "09:00",
          endTime: "10:00",
        })
      } catch (error) {
        toast({
          title: "Erro ao agendar",
          description: "Não foi possível agendar a visita. Tente novamente.",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    },
    [createSlot, newVisit, onVisitCreate],
  )

  const navigateDate = useCallback(
    (direction: "prev" | "next") => {
      const newDate = new Date(currentDate)
      switch (viewMode) {
        case "day":
          newDate.setDate(newDate.getDate() + (direction === "next" ? 1 : -1))
          break
        case "week":
          newDate.setDate(newDate.getDate() + (direction === "next" ? 7 : -7))
          break
        case "month":
          newDate.setMonth(newDate.getMonth() + (direction === "next" ? 1 : -1))
          break
      }
      setCurrentDate(newDate)
    },
    [currentDate, viewMode],
  )

  const renderVisitCard = useCallback(
    (visit: Visit, isTimeGrid = false) => {
      const duration = calculateDuration(visit.time, visit.endTime)
      const height = isTimeGrid ? getSlotHeight(duration) : "auto"

      return (
        <div
          key={visit.id}
          draggable
          onDragStart={(e) => handleDragStart(e, visit)}
          onClick={() => setSelectedVisit(visit)}
          style={isTimeGrid ? { height: `${height}px`, minHeight: "32px" } : {}}
          className={`
            ${getStatusColor(visit.status)} 
            text-white p-2 rounded-md cursor-move hover:shadow-lg transition-all
            border-l-4 shadow-sm relative group mb-1 overflow-hidden
          `}
        >
          {/* Status indicator circle */}
          <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-80"></div>

          {/* Time period */}
          <div className="flex items-center gap-1 text-xs font-medium mb-1 ml-3">
            <Clock className="h-3 w-3" />
            {visit.time}
            {visit.endTime && ` - ${visit.endTime}`}
          </div>

          {/* Client name */}
          <div className="font-semibold text-sm mb-1 truncate">{visit.clientName}</div>

          {/* Property - only show if there's space */}
          {(duration >= 60 || !isTimeGrid) && <div className="text-xs opacity-90 truncate">{visit.propertyTitle}</div>}

          {/* Agent - only show if there's space */}
          {(duration >= 90 || !isTimeGrid) && (
            <div className="text-xs opacity-75 flex items-center gap-1 mt-1">
              <User className="h-3 w-3" />
              {visit.agent}
            </div>
          )}
        </div>
      )
    },
    [calculateDuration, getSlotHeight, getStatusColor, handleDragStart],
  )

  const renderMonthView = useCallback(() => {
    const dates = getMonthDates(currentDate)
    const weeks = []

    for (let i = 0; i < dates.length; i += 7) {
      weeks.push(dates.slice(i, i + 7))
    }

    return (
      <div className="grid grid-cols-7 gap-1 h-full">
        {/* Header */}
        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
          <div key={day} className="p-2 text-center font-medium text-sm bg-gray-50 border">
            {day}
          </div>
        ))}

        {/* Calendar Grid */}
        {weeks.map((week, weekIndex) =>
          week.map((date, dayIndex) => {
            const dayVisits = getVisitsForDate(date)
            const isCurrentMonth = date.getMonth() === currentDate.getMonth()
            const isToday = date.toDateString() === new Date().toDateString()

            return (
              <div
                key={`${weekIndex}-${dayIndex}`}
                className={`
                  min-h-[120px] p-1 border border-gray-200 relative group
                  ${isCurrentMonth ? "bg-white" : "bg-gray-50"}
                  ${isToday ? "bg-blue-50 border-blue-200" : ""}
                `}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, date)}
              >
                <div className={`text-sm font-medium mb-1 ${isCurrentMonth ? "" : "text-gray-400"}`}>
                  {date.getDate()}
                </div>
                <div className="space-y-1">
                  {dayVisits.slice(0, 3).map((visit) => (
                    <div
                      key={visit.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, visit)}
                      onClick={() => setSelectedVisit(visit)}
                      className={`
                        ${getStatusColor(visit.status)} 
                        text-white p-1 rounded text-xs cursor-move hover:opacity-80 transition-all
                      `}
                    >
                      <div className="font-medium truncate">{visit.clientName}</div>
                      <div className="opacity-75 truncate">{visit.time}</div>
                    </div>
                  ))}
                  {dayVisits.length > 3 && (
                    <div className="text-xs text-gray-500 text-center">+{dayVisits.length - 3} mais</div>
                  )}
                </div>

                {/* Hover add button */}
                <button
                  onClick={() => handleSlotClick(date)}
                  className="absolute inset-0 flex items-center justify-center bg-blue-500 bg-opacity-0 hover:bg-opacity-10 transition-all opacity-0 group-hover:opacity-100"
                >
                  <Plus className="h-6 w-6 text-blue-600" />
                </button>
              </div>
            )
          }),
        )}
      </div>
    )
  }, [
    currentDate,
    getMonthDates,
    getVisitsForDate,
    handleDragOver,
    handleDrop,
    handleDragStart,
    getStatusColor,
    handleSlotClick,
  ])

  const renderWeekView = useCallback(() => {
    const weekDates = getWeekDates(currentDate)

    return (
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="grid grid-cols-8 border-b">
          <div className="p-2 border-r bg-gray-50"></div>
          {weekDates.map((date) => {
            const isToday = date.toDateString() === new Date().toDateString()
            return (
              <div
                key={date.toISOString()}
                className={`p-2 text-center border-r ${isToday ? "bg-blue-50 font-medium" : "bg-gray-50"}`}
              >
                <div className="text-sm font-medium">{date.toLocaleDateString("pt-BR", { weekday: "short" })}</div>
                <div className={`text-lg ${isToday ? "text-blue-600" : ""}`}>{date.getDate()}</div>
              </div>
            )
          })}
        </div>

        {/* Time Grid */}
        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-8 relative">
            {/* Time Column */}
            <div className="border-r bg-gray-50">
              {timeSlots.map((time) => (
                <div key={time} className="h-16 p-2 text-xs text-gray-600 border-b flex items-center">
                  {time}
                </div>
              ))}
            </div>

            {/* Day Columns */}
            {weekDates.map((date, dayIndex) => {
              const dayVisits = getVisitsForDate(date)

              return (
                <div key={date.toISOString()} className="border-r relative">
                  {/* Time slots for hover/drop zones */}
                  {timeSlots.map((time) => (
                    <div
                      key={time}
                      className="h-16 border-b hover:bg-gray-50 group relative"
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, date, time)}
                    >
                      {/* Hover add button - only shows when no overlapping visits */}
                      {!dayVisits.some((visit) => {
                        const visitStart = visit.time
                        const visitEnd = visit.endTime || visit.time
                        return time >= visitStart && time < visitEnd
                      }) && (
                        <button
                          onClick={() => handleSlotClick(date, time)}
                          className="absolute inset-0 flex items-center justify-center bg-blue-500 bg-opacity-0 hover:bg-opacity-10 transition-all opacity-0 group-hover:opacity-100 z-10"
                        >
                          <Plus className="h-5 w-5 text-blue-600" />
                        </button>
                      )}
                    </div>
                  ))}

                  {/* Positioned visits */}
                  {dayVisits.map((visit) => {
                    const startTime = visit.time
                    const [startHour, startMin] = startTime.split(":").map(Number)
                    const startMinutes = startHour * 60 + startMin
                    const baseStartMinutes = 8 * 60 // 8:00 AM
                    const topOffset = ((startMinutes - baseStartMinutes) / 30) * 64

                    return (
                      <div key={visit.id} className="absolute inset-x-1 z-20" style={{ top: `${topOffset}px` }}>
                        {renderVisitCard(visit, true)}
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }, [
    currentDate,
    getWeekDates,
    getVisitsForDate,
    timeSlots,
    handleDragOver,
    handleDrop,
    renderVisitCard,
    handleSlotClick,
  ])

  const renderDayView = useCallback(() => {
    const dayVisits = getVisitsForDate(currentDate)

    return (
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b bg-gray-50">
          <h3 className="text-lg font-medium">{format(currentDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</h3>
        </div>

        {/* Time Grid */}
        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-2">
            {/* Time Column */}
            <div className="border-r bg-gray-50">
              {timeSlots.map((time) => (
                <div key={time} className="h-16 p-3 text-sm text-gray-600 border-b flex items-center">
                  {time}
                </div>
              ))}
            </div>

            {/* Events Column */}
            <div>
              {timeSlots.map((time) => {
                const timeVisits = dayVisits.filter((visit) => visit.time.startsWith(time.slice(0, 2)))

                return (
                  <div
                    key={time}
                    className="h-16 border-b relative hover:bg-gray-50 p-1 group"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, currentDate, time)}
                  >
                    {timeVisits.map((visit) => renderVisitCard(visit))}

                    {/* Hover add button - only shows when no visits in this slot */}
                    {timeVisits.length === 0 && (
                      <button
                        onClick={() => handleSlotClick(currentDate, time)}
                        className="absolute inset-0 flex items-center justify-center bg-blue-500 bg-opacity-0 hover:bg-opacity-10 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Plus className="h-5 w-5 text-blue-600" />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }, [currentDate, getVisitsForDate, timeSlots, handleDragOver, handleDrop, renderVisitCard, handleSlotClick])

  return (
    <div className="h-full flex flex-col">
      {/* Calendar Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigateDate("prev")}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigateDate("next")}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <h2 className="text-xl font-semibold">
            {viewMode === "month" && `${format(currentDate, "MMMM yyyy", { locale: ptBR })}`}
            {viewMode === "week" &&
              `${getWeekDates(currentDate)[0].toLocaleDateString("pt-BR", {
                day: "numeric",
                month: "short",
              })} - ${getWeekDates(currentDate)[6].toLocaleDateString("pt-BR", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}`}
            {viewMode === "day" && format(currentDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
          </h2>

          <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
            Hoje
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Select value={viewMode} onValueChange={(value: "month" | "week" | "day") => setViewMode(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Dia</SelectItem>
              <SelectItem value="week">Semana</SelectItem>
              <SelectItem value="month">Mês</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="flex-1 overflow-hidden">
        {viewMode === "month" && (
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                locale={ptBR}
                className="rounded-md border"
              />
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">
                {selectedDate ? format(selectedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }) : "Selecione uma data"}
              </h3>

              {selectedDate && (
                <div className="space-y-2">
                  {getVisitsForDate(selectedDate).map((visit) => (
                    <Card key={visit.id} className="p-3">
                      <CardHeader>
                        <CardTitle>{visit.time}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{visit.time}</span>
                          <Badge className={getStatusColor(visit.status).replace("bg-", "bg-").replace("border-", "")}>
                            {visit.status}
                          </Badge>
                        </div>
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Cliente:</strong> {visit.clientName}
                          </div>
                          <div>
                            <strong>Imóvel:</strong> {visit.propertyTitle}
                          </div>
                          <div>
                            <strong>Corretor:</strong> {visit.agent}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {viewMode === "week" && renderWeekView()}
        {viewMode === "day" && renderDayView()}
      </div>

      {/* Visit Details Dialog */}
      <Dialog open={!!selectedVisit} onOpenChange={() => setSelectedVisit(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Detalhes da Visita</DialogTitle>
            <DialogDescription>Informações completas da visita agendada</DialogDescription>
          </DialogHeader>
          {selectedVisit && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Cliente</label>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span>{selectedVisit.clientName}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Status</label>
                  <div>
                    <Badge
                      className={getStatusColor(selectedVisit.status).replace("bg-", "bg-").replace("border-", "")}
                    >
                      {selectedVisit.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Imóvel</label>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                  <div>
                    <div className="font-medium">{selectedVisit.propertyTitle}</div>
                    {selectedVisit.propertyAddress && (
                      <div className="text-sm text-gray-500">{selectedVisit.propertyAddress}</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Data</label>
                  <div className="flex items-center gap-2">
                    <span>{format(new Date(selectedVisit.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Horário</label>
                  <div className="flex items-center gap-2">
                    <span>
                      {selectedVisit.time}
                      {selectedVisit.endTime && ` - ${selectedVisit.endTime}`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Telefone</label>
                  <div className="flex items-center gap-2">
                    <span>{selectedVisit.clientPhone}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <div className="flex items-center gap-2">
                    <span>{selectedVisit.clientEmail}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Corretor Responsável</label>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span>{selectedVisit.agent}</span>
                </div>
              </div>

              {selectedVisit.notes && (
                <div>
                  <label className="text-sm font-medium text-gray-500">Observações</label>
                  <div className="mt-1 p-3 bg-gray-50 rounded-md">{selectedVisit.notes}</div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Visit Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Nova Visita</DialogTitle>
            <DialogDescription>
              Agendar visita para{" "}
              {createSlot?.date && format(new Date(createSlot.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })} às{" "}
              {createSlot?.time}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateVisit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="clientName">Nome do Cliente</Label>
                <Input
                  id="clientName"
                  value={newVisit.clientName}
                  onChange={(e) => setNewVisit({ ...newVisit, clientName: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="clientPhone">Telefone</Label>
                <Input
                  id="clientPhone"
                  value={newVisit.clientPhone}
                  onChange={(e) => setNewVisit({ ...newVisit, clientPhone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="clientEmail">Email</Label>
              <Input
                id="clientEmail"
                type="email"
                value={newVisit.clientEmail}
                onChange={(e) => setNewVisit({ ...newVisit, clientEmail: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="propertyTitle">Imóvel</Label>
              <Select onValueChange={(value) => setNewVisit({ ...newVisit, propertyTitle: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um imóvel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Residencial Jardim Paulista">Residencial Jardim Paulista</SelectItem>
                  <SelectItem value="Villa Copacabana">Villa Copacabana</SelectItem>
                  <SelectItem value="Condomínio Alphaville">Condomínio Alphaville</SelectItem>
                  <SelectItem value="Edifício Central Plaza">Edifício Central Plaza</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="agent">Corretor</Label>
              <Select onValueChange={(value) => setNewVisit({ ...newVisit, agent: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um corretor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pedro Silva">Pedro Silva</SelectItem>
                  <SelectItem value="Ana Santos">Ana Santos</SelectItem>
                  <SelectItem value="Carlos Mendes">Carlos Mendes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startTime">Horário Início</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={newVisit.startTime}
                  onChange={(e) => setNewVisit({ ...newVisit, startTime: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="endTime">Horário Fim</Label>
                <Input
                  id="endTime"
                  type="time"
                  value={newVisit.endTime}
                  onChange={(e) => setNewVisit({ ...newVisit, endTime: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Observações</Label>
              <Textarea
                id="notes"
                value={newVisit.notes}
                onChange={(e) => setNewVisit({ ...newVisit, notes: e.target.value })}
                placeholder="Observações sobre a visita..."
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
                    Agendando...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Agendar Visita
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
