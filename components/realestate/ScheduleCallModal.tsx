"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarDays, Clock, Phone } from "lucide-react"
import { format } from "date-fns"
import { pt } from "date-fns/locale"

interface ScheduleCallModalProps {
  trigger: React.ReactNode
  propertyTitle?: string
  propertyId?: string
  agentName?: string
  agentPhone?: string
}

export function ScheduleCallModal({
  trigger,
  propertyTitle,
  propertyId,
  agentName,
  agentPhone,
}: ScheduleCallModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredTime: "",
    callType: "phone",
    message: "",
    propertyId: propertyId || "",
    propertyTitle: propertyTitle || "",
    agentName: agentName || "",
    agentPhone: agentPhone || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const callData = {
        ...formData,
        callDate: selectedDate?.toISOString(),
        type: "call_scheduling",
      }

      const response = await fetch("/api/schedule-call", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(callData),
      })

      if (response.ok) {
        setIsOpen(false)
        setFormData({
          name: "",
          email: "",
          phone: "",
          preferredTime: "",
          callType: "phone",
          message: "",
          propertyId: propertyId || "",
          propertyTitle: propertyTitle || "",
          agentName: agentName || "",
          agentPhone: agentPhone || "",
        })
        setSelectedDate(undefined)
        alert("Chamada agendada com sucesso! Entraremos em contacto na data e hora marcadas.")
      } else {
        throw new Error("Failed to schedule call")
      }
    } catch (error) {
      alert("Erro ao agendar chamada. Tente novamente.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
  ]

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Agendar Chamada</DialogTitle>
          {propertyTitle && <p className="text-sm text-gray-600">Sobre: {propertyTitle}</p>}
          {agentName && <p className="text-sm text-gray-600">Com: {agentName}</p>}
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Nome *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => updateFormData("name", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData("email", e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="phone">Telefone *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => updateFormData("phone", e.target.value)}
              required
            />
          </div>

          <div>
            <Label>Tipo de Chamada</Label>
            <Select value={formData.callType} onValueChange={(value) => updateFormData("callType", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="phone">
                  <div className="flex items-center">
                    <Phone className="mr-2 h-4 w-4" />
                    Chamada Telefónica
                  </div>
                </SelectItem>
                <SelectItem value="whatsapp">
                  <div className="flex items-center">
                    <Phone className="mr-2 h-4 w-4" />
                    WhatsApp
                  </div>
                </SelectItem>
                <SelectItem value="video">
                  <div className="flex items-center">
                    <Phone className="mr-2 h-4 w-4" />
                    Videochamada
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Data Preferida *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP", { locale: pt }) : "Selecionar data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label>Hora Preferida</Label>
              <Select value={formData.preferredTime} onValueChange={(value) => updateFormData("preferredTime", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecionar hora" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      <div className="flex items-center">
                        <Clock className="mr-2 h-4 w-4" />
                        {time}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="message">Assunto da Chamada</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => updateFormData("message", e.target.value)}
              placeholder="Do que gostaria de falar? (financiamento, detalhes do imóvel, visita, etc.)"
              rows={3}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting || !selectedDate} className="flex-1">
              {isSubmitting ? "Agendando..." : "Agendar Chamada"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
