import { EmailTemplateBase } from "../email-template-base"

interface VisitReminderProps {
  clientName: string
  propertyTitle: string
  propertyAddress: string
  visitDate: string
  visitTime: string
  agentName: string
  agentPhone: string
  hoursUntilVisit: number
}

export function VisitReminderTemplate({
  clientName,
  propertyTitle,
  propertyAddress,
  visitDate,
  visitTime,
  agentName,
  agentPhone,
  hoursUntilVisit,
}: VisitReminderProps) {
  return (
    <EmailTemplateBase previewText={`Lembrete: Visita em ${hoursUntilVisit} horas`}>
      <div>
        <h1
          style={{
            margin: "0 0 20px 0",
            color: "#111827",
            fontSize: "24px",
            fontWeight: "600",
            lineHeight: "1.25",
          }}
        >
          🔔 Lembrete de Visita
        </h1>

        <p
          style={{
            margin: "0 0 20px 0",
            color: "#374151",
            fontSize: "16px",
            lineHeight: "1.5",
          }}
        >
          Olá {clientName}, este é um lembrete da sua visita agendada para hoje!
        </p>

        {/* Countdown Card */}
        <div
          style={{
            backgroundColor: "#fef3c7",
            border: "1px solid #fcd34d",
            borderRadius: "8px",
            padding: "20px",
            margin: "0 0 30px 0",
            textAlign: "center",
          }}
        >
          <h3
            style={{
              margin: "0 0 10px 0",
              color: "#92400e",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            Sua visita é em {hoursUntilVisit} {hoursUntilVisit === 1 ? "hora" : "horas"}!
          </h3>
          <p
            style={{
              margin: "0",
              color: "#92400e",
              fontSize: "14px",
            }}
          >
            {visitDate} às {visitTime}
          </p>
        </div>

        {/* Visit Details */}
        <div
          style={{
            backgroundColor: "#f3f4f6",
            borderRadius: "8px",
            padding: "20px",
            margin: "0 0 30px 0",
          }}
        >
          <h4
            style={{
              margin: "0 0 15px 0",
              color: "#111827",
              fontSize: "16px",
              fontWeight: "600",
            }}
          >
            Detalhes da Visita
          </h4>

          <table role="presentation" style={{ width: "100%" }}>
            <tr>
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>Imóvel:</td>
              <td style={{ padding: "5px 0", color: "#111827", fontSize: "14px" }}>{propertyTitle}</td>
            </tr>
            <tr>
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>Endereço:</td>
              <td style={{ padding: "5px 0", color: "#111827", fontSize: "14px" }}>{propertyAddress}</td>
            </tr>
            <tr>
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>Corretor:</td>
              <td style={{ padding: "5px 0", color: "#111827", fontSize: "14px" }}>
                {agentName} - {agentPhone}
              </td>
            </tr>
          </table>
        </div>

        {/* Quick Actions */}
        <div
          style={{
            backgroundColor: "#ecfdf5",
            border: "1px solid #d1fae5",
            borderRadius: "8px",
            padding: "20px",
            margin: "0 0 30px 0",
          }}
        >
          <h4
            style={{
              margin: "0 0 15px 0",
              color: "#065f46",
              fontSize: "16px",
              fontWeight: "600",
            }}
          >
            Preparação para a Visita
          </h4>
          <ul
            style={{
              margin: "0",
              paddingLeft: "20px",
              color: "#065f46",
              fontSize: "14px",
              lineHeight: "1.5",
            }}
          >
            <li>Confirme o endereço e calcule o tempo de deslocamento</li>
            <li>Traga documento de identificação</li>
            <li>Prepare suas perguntas sobre o imóvel</li>
            <li>Use roupas e calçados confortáveis</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div style={{ textAlign: "center", margin: "0 0 30px 0" }}>
          <a
            href={`https://maps.google.com/maps?q=${encodeURIComponent(propertyAddress)}`}
            style={{
              display: "inline-block",
              backgroundColor: "#3b82f6",
              color: "#ffffff",
              textDecoration: "none",
              padding: "12px 24px",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "600",
              margin: "0 10px 10px 0",
            }}
          >
            Ver no Mapa
          </a>

          <a
            href={`tel:${agentPhone}`}
            style={{
              display: "inline-block",
              backgroundColor: "#10b981",
              color: "#ffffff",
              textDecoration: "none",
              padding: "12px 24px",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "600",
              margin: "0 10px 10px 0",
            }}
          >
            Ligar para o Corretor
          </a>
        </div>

        <p
          style={{
            margin: "0",
            color: "#6b7280",
            fontSize: "14px",
            lineHeight: "1.5",
          }}
        >
          Caso precise cancelar ou reagendar, entre em contato conosco o quanto antes. Estamos ansiosos para mostrar
          este imóvel para você!
        </p>
      </div>
    </EmailTemplateBase>
  )
}
