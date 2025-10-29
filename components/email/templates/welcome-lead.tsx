import { EmailTemplateBase } from "../email-template-base"

interface WelcomeLeadProps {
  leadName: string
  propertyTitle: string
  propertyAddress: string
  agentName: string
  agentPhone: string
  agentEmail: string
}

export function WelcomeLeadTemplate({
  leadName,
  propertyTitle,
  propertyAddress,
  agentName,
  agentPhone,
  agentEmail,
}: WelcomeLeadProps) {
  return (
    <EmailTemplateBase previewText={`Olá ${leadName}, obrigado pelo seu interesse em ${propertyTitle}`}>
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
          Olá {leadName}! 👋
        </h1>

        <p
          style={{
            margin: "0 0 20px 0",
            color: "#374151",
            fontSize: "16px",
            lineHeight: "1.5",
          }}
        >
          Obrigado pelo seu interesse no imóvel <strong>{propertyTitle}</strong> localizado em {propertyAddress}.
        </p>

        <p
          style={{
            margin: "0 0 30px 0",
            color: "#374151",
            fontSize: "16px",
            lineHeight: "1.5",
          }}
        >
          Recebemos sua solicitação e em breve entraremos em contato para agendar uma visita e esclarecer todas as suas
          dúvidas.
        </p>

        {/* Agent Info Card */}
        <div
          style={{
            backgroundColor: "#f3f4f6",
            borderRadius: "8px",
            padding: "20px",
            margin: "0 0 30px 0",
          }}
        >
          <h3
            style={{
              margin: "0 0 15px 0",
              color: "#111827",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            Seu Corretor Responsável
          </h3>

          <table role="presentation" style={{ width: "100%" }}>
            <tr>
              <td style={{ width: "60px", verticalAlign: "top" }}>
                <div
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    backgroundColor: "#3b82f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  {agentName.charAt(0)}
                </div>
              </td>
              <td style={{ verticalAlign: "top" }}>
                <p
                  style={{
                    margin: "0 0 5px 0",
                    color: "#111827",
                    fontSize: "16px",
                    fontWeight: "600",
                  }}
                >
                  {agentName}
                </p>
                <p
                  style={{
                    margin: "0 0 5px 0",
                    color: "#6b7280",
                    fontSize: "14px",
                  }}
                >
                  📞 {agentPhone}
                </p>
                <p
                  style={{
                    margin: "0",
                    color: "#6b7280",
                    fontSize: "14px",
                  }}
                >
                  ✉️ {agentEmail}
                </p>
              </td>
            </tr>
          </table>
        </div>

        {/* CTA Button */}
        <div style={{ textAlign: "center", margin: "0 0 30px 0" }}>
          <a
            href={`https://cliqueimovel.com/properties/${propertyTitle.toLowerCase().replace(/\s+/g, "-")}`}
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
            Ver Detalhes do Imóvel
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
          Caso tenha alguma dúvida, não hesite em entrar em contato conosco. Estamos aqui para ajudá-lo a encontrar o
          imóvel dos seus sonhos!
        </p>
      </div>
    </EmailTemplateBase>
  )
}
