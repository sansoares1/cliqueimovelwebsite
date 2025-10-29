import { EmailTemplateBase } from "../email-template-base"

interface VisitConfirmationProps {
  clientName: string
  propertyTitle: string
  propertyAddress: string
  visitDate: string
  visitTime: string
  agentName: string
  agentPhone: string
  notes?: string
}

export function VisitConfirmationTemplate({
  clientName,
  propertyTitle,
  propertyAddress,
  visitDate,
  visitTime,
  agentName,
  agentPhone,
  notes,
}: VisitConfirmationProps) {
  return (
    <EmailTemplateBase previewText={`Visita confirmada para ${visitDate} às ${visitTime}`}>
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
          Visita Confirmada! ✅
        </h1>

        <p
          style={{
            margin: "0 0 20px 0",
            color: "#374151",
            fontSize: "16px",
            lineHeight: "1.5",
          }}
        >
          Olá {clientName}, sua visita foi confirmada com sucesso!
        </p>

        {/* Visit Details Card */}
        <div
          style={{
            backgroundColor: "#ecfdf5",
            border: "1px solid #d1fae5",
            borderRadius: "8px",
            padding: "20px",
            margin: "0 0 30px 0",
          }}
        >
          <h3
            style={{
              margin: "0 0 15px 0",
              color: "#065f46",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            Detalhes da Visita
          </h3>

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
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>Data:</td>
              <td style={{ padding: "5px 0", color: "#111827", fontSize: "14px" }}>{visitDate}</td>
            </tr>
            <tr>
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>Horário:</td>
              <td style={{ padding: "5px 0", color: "#111827", fontSize: "14px" }}>{visitTime}</td>
            </tr>
            <tr>
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>Corretor:</td>
              <td style={{ padding: "5px 0", color: "#111827", fontSize: "14px" }}>
                {agentName} - {agentPhone}
              </td>
            </tr>
          </table>

          {notes && (
            <div style={{ marginTop: "15px" }}>
              <p
                style={{
                  margin: "0 0 5px 0",
                  color: "#374151",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Observações:
              </p>
              <p
                style={{
                  margin: "0",
                  color: "#111827",
                  fontSize: "14px",
                  fontStyle: "italic",
                }}
              >
                {notes}
              </p>
            </div>
          )}
        </div>

        {/* Important Notes */}
        <div
          style={{
            backgroundColor: "#fef3c7",
            border: "1px solid #fcd34d",
            borderRadius: "8px",
            padding: "20px",
            margin: "0 0 30px 0",
          }}
        >
          <h4
            style={{
              margin: "0 0 10px 0",
              color: "#92400e",
              fontSize: "16px",
              fontWeight: "600",
            }}
          >
            Informações Importantes
          </h4>
          <ul
            style={{
              margin: "0",
              paddingLeft: "20px",
              color: "#92400e",
              fontSize: "14px",
              lineHeight: "1.5",
            }}
          >
            <li>Chegue com 5 minutos de antecedência</li>
            <li>Traga um documento de identificação</li>
            <li>Use calçados confortáveis</li>
            <li>Sinta-se à vontade para fazer perguntas</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div style={{ textAlign: "center", margin: "0 0 30px 0" }}>
          <a
            href="https://calendar.google.com/calendar/render?action=TEMPLATE"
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
            Adicionar ao Calendário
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
          Caso precise reagendar ou cancelar, entre em contato conosco com pelo menos 2 horas de antecedência.
        </p>
      </div>
    </EmailTemplateBase>
  )
}
