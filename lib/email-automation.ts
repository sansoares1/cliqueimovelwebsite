import { emailService } from "./email-service"

interface AutomationRule {
  id: string
  name: string
  trigger: "lead_created" | "visit_scheduled" | "visit_reminder" | "contract_updated"
  template: string
  active: boolean
  delay?: number // em minutos
  conditions?: Record<string, any>
}

class EmailAutomation {
  private rules: AutomationRule[] = [
    {
      id: "1",
      name: "Boas-vindas para Novos Leads",
      trigger: "lead_created",
      template: "welcome",
      active: true,
    },
    {
      id: "2",
      name: "Confirmação de Visita",
      trigger: "visit_scheduled",
      template: "visit-confirmation",
      active: true,
    },
    {
      id: "3",
      name: "Lembrete de Visita",
      trigger: "visit_reminder",
      template: "visit-reminder",
      active: true,
      delay: 120, // 2 horas antes
    },
    {
      id: "4",
      name: "Atualização de Contrato",
      trigger: "contract_updated",
      template: "contract-update",
      active: true,
    },
  ]

  async triggerAutomation(trigger: string, data: any) {
    const activeRules = this.rules.filter((rule) => rule.trigger === trigger && rule.active)

    for (const rule of activeRules) {
      try {
        if (rule.delay) {
          // Agendar para envio posterior
          setTimeout(
            () => {
              this.executeRule(rule, data)
            },
            rule.delay * 60 * 1000,
          )
        } else {
          // Executar imediatamente
          await this.executeRule(rule, data)
        }
      } catch (error) {
        console.error(`Error executing automation rule ${rule.id}:`, error)
      }
    }
  }

  private async executeRule(rule: AutomationRule, data: any) {
    switch (rule.template) {
      case "welcome":
        return emailService.sendWelcomeEmail({
          to: data.email,
          leadName: data.name,
          propertyTitle: data.propertyTitle,
          propertyAddress: data.propertyAddress,
          agentName: data.agentName,
          agentPhone: data.agentPhone,
          agentEmail: data.agentEmail,
        })

      case "visit-confirmation":
        return emailService.sendVisitConfirmation({
          to: data.clientEmail,
          clientName: data.clientName,
          propertyTitle: data.propertyTitle,
          propertyAddress: data.propertyAddress,
          visitDate: data.visitDate,
          visitTime: data.visitTime,
          agentName: data.agentName,
          agentPhone: data.agentPhone,
          notes: data.notes,
        })

      case "visit-reminder":
        return emailService.sendVisitReminder({
          to: data.clientEmail,
          clientName: data.clientName,
          propertyTitle: data.propertyTitle,
          propertyAddress: data.propertyAddress,
          visitDate: data.visitDate,
          visitTime: data.visitTime,
          agentName: data.agentName,
          agentPhone: data.agentPhone,
          hoursUntilVisit: data.hoursUntilVisit,
        })

      case "contract-update":
        return emailService.sendContractUpdate({
          to: data.clientEmail,
          clientName: data.clientName,
          propertyTitle: data.propertyTitle,
          contractStatus: data.contractStatus,
          contractValue: data.contractValue,
          nextSteps: data.nextSteps,
          agentName: data.agentName,
          agentPhone: data.agentPhone,
        })

      default:
        console.warn(`Unknown template: ${rule.template}`)
    }
  }

  // Métodos para gerenciar regras
  addRule(rule: Omit<AutomationRule, "id">) {
    const newRule: AutomationRule = {
      ...rule,
      id: `rule_${Date.now()}`,
    }
    this.rules.push(newRule)
    return newRule
  }

  updateRule(id: string, updates: Partial<AutomationRule>) {
    const ruleIndex = this.rules.findIndex((rule) => rule.id === id)
    if (ruleIndex !== -1) {
      this.rules[ruleIndex] = { ...this.rules[ruleIndex], ...updates }
      return this.rules[ruleIndex]
    }
    return null
  }

  deleteRule(id: string) {
    const ruleIndex = this.rules.findIndex((rule) => rule.id === id)
    if (ruleIndex !== -1) {
      this.rules.splice(ruleIndex, 1)
      return true
    }
    return false
  }

  getRules() {
    return this.rules
  }

  toggleRule(id: string) {
    const rule = this.rules.find((rule) => rule.id === id)
    if (rule) {
      rule.active = !rule.active
      return rule
    }
    return null
  }
}

export const emailAutomation = new EmailAutomation()
export { EmailAutomation }
