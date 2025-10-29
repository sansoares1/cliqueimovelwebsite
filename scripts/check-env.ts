#!/usr/bin/env tsx

import { z } from "zod"
import chalk from "chalk"

// Define environment variable schemas
const requiredEnvSchema = z.object({
  SUPABASE_URL: z.string().url("Invalid Supabase URL format"),
  SUPABASE_ANON_KEY: z.string().min(1, "Supabase anon key is required"),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, "Supabase service role key is required"),
  NEXTAUTH_SECRET: z.string().min(32, "NextAuth secret must be at least 32 characters"),
})

const optionalEnvSchema = z.object({
  NEXTAUTH_URL: z.string().url().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
  RESEND_API_KEY: z.string().optional(),
  BLOB_READ_WRITE_TOKEN: z.string().optional(),
  NEXT_PUBLIC_GA_ID: z.string().optional(),
  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: z.string().optional(),
  WHATSAPP_API_KEY: z.string().optional(),
  TWILIO_ACCOUNT_SID: z.string().optional(),
  TWILIO_AUTH_TOKEN: z.string().optional(),
  STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
})

interface EnvCheck {
  name: string
  description: string
  required: boolean
  present: boolean
  valid: boolean
  error?: string
}

class EnvironmentChecker {
  private checks: EnvCheck[] = []

  constructor() {
    this.performChecks()
  }

  private performChecks(): void {
    console.log(chalk.blue("🔍 Environment Variables Verification\n"))

    // Check required variables
    this.checkRequired()

    // Check optional variables
    this.checkOptional()

    // Check environment-specific variables
    this.checkEnvironmentSpecific()
  }

  private checkRequired(): void {
    console.log(chalk.green("📋 Required Variables:"))

    try {
      const env = requiredEnvSchema.parse(process.env)

      Object.keys(requiredEnvSchema.shape).forEach((key) => {
        this.addCheck({
          name: key,
          description: this.getDescription(key),
          required: true,
          present: true,
          valid: true,
        })
      })

      console.log(chalk.green("   ✅ All required variables are present and valid\n"))
    } catch (error) {
      if (error instanceof z.ZodError) {
        error.errors.forEach((err) => {
          const fieldName = err.path[0] as string
          this.addCheck({
            name: fieldName,
            description: this.getDescription(fieldName),
            required: true,
            present: process.env[fieldName] !== undefined,
            valid: false,
            error: err.message,
          })
        })
      }
    }
  }

  private checkOptional(): void {
    console.log(chalk.green("📋 Optional Variables:"))

    const optionalVars = [
      { key: "NEXTAUTH_URL", desc: "Application URL for authentication" },
      { key: "NEXT_PUBLIC_APP_URL", desc: "Public application URL" },
      { key: "RESEND_API_KEY", desc: "Email service integration" },
      { key: "BLOB_READ_WRITE_TOKEN", desc: "File storage access" },
      { key: "NEXT_PUBLIC_GA_ID", desc: "Google Analytics tracking" },
      { key: "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY", desc: "Google Maps integration" },
      { key: "WHATSAPP_API_KEY", desc: "WhatsApp Business API" },
      { key: "TWILIO_ACCOUNT_SID", desc: "SMS service integration" },
      { key: "STRIPE_PUBLISHABLE_KEY", desc: "Payment processing" },
    ]

    optionalVars.forEach(({ key, desc }) => {
      const present = process.env[key] !== undefined
      const status = present ? chalk.green("✅ Configured") : chalk.yellow("⚠️  Not configured")

      console.log(`   ${desc}: ${status}`)

      this.addCheck({
        name: key,
        description: desc,
        required: false,
        present,
        valid: present, // If present, assume valid for optional vars
      })
    })

    console.log()
  }

  private checkEnvironmentSpecific(): void {
    const nodeEnv = process.env.NODE_ENV
    console.log(chalk.green(`📋 Environment: ${nodeEnv || "development"}`))

    // Check environment-specific requirements
    if (nodeEnv === "production") {
      this.checkProductionRequirements()
    } else if (nodeEnv === "development") {
      this.checkDevelopmentRequirements()
    }

    console.log()
  }

  private checkProductionRequirements(): void {
    const productionRequired = ["NEXTAUTH_URL", "NEXT_PUBLIC_APP_URL", "RESEND_API_KEY"]

    productionRequired.forEach((key) => {
      const present = process.env[key] !== undefined
      if (!present) {
        console.log(chalk.red(`   ❌ ${key} is required in production`))
      } else {
        console.log(chalk.green(`   ✅ ${key} configured for production`))
      }
    })
  }

  private checkDevelopmentRequirements(): void {
    // Check for common development issues
    if (process.env.NEXTAUTH_URL && !process.env.NEXTAUTH_URL.includes("localhost")) {
      console.log(chalk.yellow("   ⚠️  NEXTAUTH_URL should use localhost in development"))
    }

    if (!process.env.NEXTAUTH_SECRET) {
      console.log(chalk.yellow("   ⚠️  Consider setting NEXTAUTH_SECRET even in development"))
    }
  }

  private addCheck(check: EnvCheck): void {
    this.checks.push(check)
  }

  private getDescription(key: string): string {
    const descriptions: Record<string, string> = {
      SUPABASE_URL: "Supabase project URL",
      SUPABASE_ANON_KEY: "Supabase anonymous access key",
      SUPABASE_SERVICE_ROLE_KEY: "Supabase service role key (admin access)",
      NEXTAUTH_SECRET: "NextAuth.js secret for JWT signing",
      NEXTAUTH_URL: "Application URL for authentication callbacks",
      NEXT_PUBLIC_APP_URL: "Public application URL",
      RESEND_API_KEY: "Resend email service API key",
      BLOB_READ_WRITE_TOKEN: "Vercel Blob storage access token",
      NEXT_PUBLIC_GA_ID: "Google Analytics measurement ID",
      NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: "Google Maps JavaScript API key",
      WHATSAPP_API_KEY: "WhatsApp Business API access key",
      TWILIO_ACCOUNT_SID: "Twilio account identifier",
      STRIPE_PUBLISHABLE_KEY: "Stripe publishable key for payments",
    }

    return descriptions[key] || "Environment variable"
  }

  public generateReport(): boolean {
    console.log(chalk.blue("📊 Environment Verification Summary\n"))

    const requiredChecks = this.checks.filter((c) => c.required)
    const optionalChecks = this.checks.filter((c) => !c.required)

    const requiredPassed = requiredChecks.filter((c) => c.present && c.valid).length
    const requiredTotal = requiredChecks.length

    const optionalConfigured = optionalChecks.filter((c) => c.present).length
    const optionalTotal = optionalChecks.length

    console.log(
      `Required Variables: ${requiredPassed}/${requiredTotal} ${requiredPassed === requiredTotal ? "✅" : "❌"}`,
    )
    console.log(`Optional Variables: ${optionalConfigured}/${optionalTotal} configured`)

    // Show failed checks
    const failedChecks = this.checks.filter((c) => c.required && (!c.present || !c.valid))
    if (failedChecks.length > 0) {
      console.log(chalk.red("\n❌ Failed Checks:"))
      failedChecks.forEach((check) => {
        console.log(chalk.red(`   ${check.name}: ${check.error || "Missing or invalid"}`))
      })
    }

    // Show recommendations
    console.log(chalk.blue("\n💡 Recommendations:"))

    if (failedChecks.length > 0) {
      console.log(chalk.yellow("   1. Fix required environment variables listed above"))
      console.log(chalk.yellow("   2. Check .env.local file exists and has correct values"))
      console.log(chalk.yellow("   3. Verify environment variable names match exactly"))
    }

    const unconfiguredOptional = optionalChecks.filter((c) => !c.present)
    if (unconfiguredOptional.length > 0) {
      console.log(
        chalk.yellow(
          `   4. Consider configuring optional integrations: ${unconfiguredOptional.map((c) => c.name).join(", ")}`,
        ),
      )
    }

    if (failedChecks.length === 0) {
      console.log(chalk.green("   🎉 All required variables are properly configured!"))

      if (unconfiguredOptional.length === 0) {
        console.log(chalk.green("   🌟 All optional integrations are also configured!"))
      }
    }

    console.log()

    // Return success status
    return failedChecks.length === 0
  }

  public getChecks(): EnvCheck[] {
    return this.checks
  }
}

// Run if called directly
if (require.main === module) {
  const checker = new EnvironmentChecker()
  const success = checker.generateReport()
  process.exit(success ? 0 : 1)
}

export { EnvironmentChecker }
