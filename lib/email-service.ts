import { WelcomeLeadTemplate } from "@/components/email/templates/welcome-lead"
import { VisitConfirmationTemplate } from "@/components/email/templates/visit-confirmation"
import { VisitReminderTemplate } from "@/components/email/templates/visit-reminder"
import { ContractUpdateTemplate } from "@/components/email/templates/contract-update"
import { render } from "@react-email/render"

interface EmailConfig {
  smtpHost: string
  smtpPort: number
  smtpUser: string
  smtpPass: string
  fromName: string
  fromEmail: string
}

interface SendEmailParams {
  to: string
  subject: string
  html: string
  text?: string
}

class EmailService {
  private config: EmailConfig

  constructor(config: EmailConfig) {
    this.config = config
  }

  async sendEmail({ to, subject, html, text }: SendEmailParams) {
    try {
      // Em um ambiente real, você usaria um serviço como Nodemailer, SendGrid, etc.
      console.log("Sending email:", { to, subject })

      // Simulação de envio de email
      return {
        success: true,
        messageId: `msg_${Date.now()}`,
      }
    } catch (error) {
      console.error("Error sending email:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  async sendWelcomeEmail(params: {
    to: string
    leadName: string
    propertyTitle: string
    propertyAddress: string
    agentName: string
    agentPhone: string
    agentEmail: string
  }) {
    const html = render(
      WelcomeLeadTemplate({
        leadName: params.leadName,
        propertyTitle: params.propertyTitle,
        propertyAddress: params.propertyAddress,
        agentName: params.agentName,
        agentPhone: params.agentPhone,
        agentEmail: params.agentEmail,
      }),
    )

    return this.sendEmail({
      to: params.to,
      subject: `Obrigado pelo seu interesse - ${params.propertyTitle}`,
      html,
    })
  }

  async sendVisitConfirmation(params: {
    to: string
    clientName: string
    propertyTitle: string
    propertyAddress: string
    visitDate: string
    visitTime: string
    agentName: string
    agentPhone: string
    notes?: string
  }) {
    const html = render(
      VisitConfirmationTemplate({
        clientName: params.clientName,
        propertyTitle: params.propertyTitle,
        propertyAddress: params.propertyAddress,
        visitDate: params.visitDate,
        visitTime: params.visitTime,
        agentName: params.agentName,
        agentPhone: params.agentPhone,
        notes: params.notes,
      }),
    )

    return this.sendEmail({
      to: params.to,
      subject: `Visita confirmada para ${params.visitDate} - ${params.propertyTitle}`,
      html,
    })
  }

  async sendVisitReminder(params: {
    to: string
    clientName: string
    propertyTitle: string
    propertyAddress: string
    visitDate: string
    visitTime: string
    agentName: string
    agentPhone: string
    hoursUntilVisit: number
  }) {
    const html = render(
      VisitReminderTemplate({
        clientName: params.clientName,
        propertyTitle: params.propertyTitle,
        propertyAddress: params.propertyAddress,
        visitDate: params.visitDate,
        visitTime: params.visitTime,
        agentName: params.agentName,
        agentPhone: params.agentPhone,
        hoursUntilVisit: params.hoursUntilVisit,
      }),
    )

    return this.sendEmail({
      to: params.to,
      subject: `Lembrete: Sua visita é hoje às ${params.visitTime}`,
      html,
    })
  }

  async sendContractUpdate(params: {
    to: string
    clientName: string
    propertyTitle: string
    contractStatus: "pending" | "approved" | "rejected" | "signed"
    contractValue: string
    nextSteps?: string
    agentName: string
    agentPhone: string
  }) {
    const html = render(
      ContractUpdateTemplate({
        clientName: params.clientName,
        propertyTitle: params.propertyTitle,
        contractStatus: params.contractStatus,
        contractValue: params.contractValue,
        nextSteps: params.nextSteps,
        agentName: params.agentName,
        agentPhone: params.agentPhone,
      }),
    )

    const statusTitles = {
      pending: "Proposta em Análise",
      approved: "Proposta Aprovada",
      rejected: "Proposta Rejeitada",
      signed: "Contrato Assinado",
    }

    return this.sendEmail({
      to: params.to,
      subject: `${statusTitles[params.contractStatus]} - ${params.propertyTitle}`,
      html,
    })
  }
}

// Configuração padrão (em produção, isso viria de variáveis de ambiente)
const defaultConfig: EmailConfig = {
  smtpHost: process.env.SMTP_HOST || "smtp.gmail.com",
  smtpPort: Number.parseInt(process.env.SMTP_PORT || "587"),
  smtpUser: process.env.SMTP_USER || "noreply@cliqueimovel.com",
  smtpPass: process.env.SMTP_PASS || "",
  fromName: process.env.FROM_NAME || "cliqueimovel.com",
  fromEmail: process.env.FROM_EMAIL || "noreply@cliqueimovel.com",
}

export const emailService = new EmailService(defaultConfig)
export { EmailService }
