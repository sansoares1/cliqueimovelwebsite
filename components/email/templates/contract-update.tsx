import { EmailTemplateBase } from "../email-template-base"

interface ContractUpdateProps {
  clientName: string
  propertyTitle: string
  contractStatus: "pending" | "approved" | "rejected" | "signed"
  contractValue: string
  nextSteps?: string
  agentName: string
  agentPhone: string
}

export function ContractUpdateTemplate({
  clientName,
  propertyTitle,
  contractStatus,
  contractValue,
  nextSteps,
  agentName,
  agentPhone,
}: ContractUpdateProps) {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pending":
        return {
          title: "Proposta em Análise",
          color: "#f59e0b",
          bgColor: "#fef3c7",
          borderColor: "#fcd34d",
          icon: "⏳",
        }
      case "approved":
        return {
          title: "Proposta Aprovada",
          color: "#10b981",
          bgColor: "#ecfdf5",
          borderColor: "#d1fae5",
          icon: "✅",
        }
      case "rejected":
        return {
          title: "Proposta Rejeitada",
          color: "#ef4444",
          bgColor: "#fef2f2",
          borderColor: "#fecaca",
          icon: "❌",
        }
      case "signed":
        return {
          title: "Contrato Assinado",
          color: "#8b5cf6",
          bgColor: "#f3e8ff",
          borderColor: "#ddd6fe",
          icon: "🎉",
        }
      default:
        return {
          title: "Atualização do Contrato",
          color: "#6b7280",
          bgColor: "#f9fafb",
          borderColor: "#e5e7eb",
          icon: "📄",
        }
    }
  }

  const statusInfo = getStatusInfo(contractStatus)

  return (
    <EmailTemplateBase previewText={`${statusInfo.title} - ${propertyTitle}`}>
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
          {statusInfo.icon} {statusInfo.title}
        </h1>

        <p
          style={{
            margin: "0 0 20px 0",
            color: "#374151",
            fontSize: "16px",
            lineHeight: "1.5",
          }}
        >
          Olá {clientName}, temos uma atualização sobre sua proposta para o imóvel <strong>{propertyTitle}</strong>.
        </p>

        {/* Status Card */}
        <div
          style={{
            backgroundColor: statusInfo.bgColor,
            border: `1px solid ${statusInfo.borderColor}`,
            borderRadius: "8px",
            padding: "20px",
            margin: "0 0 30px 0",
          }}
        >
          <h3
            style={{
              margin: "0 0 15px 0",
              color: statusInfo.color,
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            Status da Proposta
          </h3>

          <table role="presentation" style={{ width: "100%" }}>
            <tr>
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>Imóvel:</td>
              <td style={{ padding: "5px 0", color: "#111827", fontSize: "14px" }}>{propertyTitle}</td>
            </tr>
            <tr>
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>
                Valor da Proposta:
              </td>
              <td style={{ padding: "5px 0", color: "#111827", fontSize: "14px", fontWeight: "600" }}>
                {contractValue}
              </td>
            </tr>
            <tr>
              <td style={{ padding: "5px 0", color: "#374151", fontSize: "14px", fontWeight: "600" }}>Status:</td>
              <td style={{ padding: "5px 0", color: statusInfo.color, fontSize: "14px", fontWeight: "600" }}>
                {statusInfo.title}
              </td>
            </tr>
          </table>
        </div>

        {/* Next Steps */}
        {nextSteps && (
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
                margin: "0 0 10px 0",
                color: "#111827",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              Próximos Passos
            </h4>
            <p
              style={{
                margin: "0",
                color: "#374151",
                fontSize: "14px",
                lineHeight: "1.5",
              }}
            >
              {nextSteps}
            </p>
          </div>
        )}

        {/* Agent Contact */}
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
              margin: "0 0 10px 0",
              color: "#111827",
              fontSize: "16px",
              fontWeight: "600",
            }}
          >
            Seu Corretor
          </h4>
          <p
            style={{
              margin: "0 0 5px 0",
              color: "#374151",
              fontSize: "14px",
            }}
          >
            <strong>{agentName}</strong>
          </p>
          <p
            style={{
              margin: "0",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            📞 {agentPhone}
          </p>
        </div>

        {/* CTA Button */}
        <div style={{ textAlign: "center", margin: "0 0 30px 0" }}>
          <a
            href={`tel:${agentPhone}`}
            style={{
              display: "inline-block",
              backgroundColor: "#3b82f6",
              color: "#ffffff",
              textDecoration: "none",
              padding: "12px 24px",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "600",
            }}
          >
            Falar com o Corretor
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
          Caso tenha alguma dúvida sobre este processo, não hesite em entrar em contato conosco. Estamos aqui para
          ajudá-lo!
        </p>
      </div>
    </EmailTemplateBase>
  )
}
