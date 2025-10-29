#!/usr/bin/env tsx

import { readdirSync, readFileSync, statSync } from "fs"
import { join, extname } from "path"
import chalk from "chalk"

interface TranslationKey {
  key: string
  file: string
  line: number
}

interface LocaleAnalysis {
  locale: string
  totalKeys: number
  missingKeys: string[]
  unusedKeys: string[]
  coverage: number
}

class I18nVerifier {
  private locales = ["pt", "en", "es"]
  private dictionaries: Record<string, any> = {}
  private usedKeys = new Set<string>()
  private allKeys = new Set<string>()

  constructor() {
    this.loadDictionaries()
    this.scanCodeForKeys()
  }

  private loadDictionaries(): void {
    console.log(chalk.blue("📚 Loading translation dictionaries...\n"))

    for (const locale of this.locales) {
      try {
        const dictPath = join(process.cwd(), "app/lib/i18n/dictionaries", `${locale}.json`)
        const content = readFileSync(dictPath, "utf-8")
        this.dictionaries[locale] = JSON.parse(content)

        // Collect all keys from this dictionary
        this.collectKeys(this.dictionaries[locale], "", locale)

        console.log(chalk.green(`✅ Loaded ${locale}.json`))
      } catch (error) {
        console.log(chalk.red(`❌ Failed to load ${locale}.json: ${error.message}`))
      }
    }
    console.log()
  }

  private collectKeys(obj: any, prefix: string, locale: string): void {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key

      if (typeof value === "object" && value !== null) {
        this.collectKeys(value, fullKey, locale)
      } else {
        this.allKeys.add(fullKey)
      }
    }
  }

  private scanCodeForKeys(): void {
    console.log(chalk.blue("🔍 Scanning code for translation key usage...\n"))

    const srcDirs = ["app", "components", "lib"]

    for (const dir of srcDirs) {
      const fullPath = join(process.cwd(), dir)
      if (this.directoryExists(fullPath)) {
        this.scanDirectory(fullPath)
      }
    }

    console.log(chalk.green(`✅ Found ${this.usedKeys.size} unique translation keys in code\n`))
  }

  private directoryExists(path: string): boolean {
    try {
      return statSync(path).isDirectory()
    } catch {
      return false
    }
  }

  private scanDirectory(dir: string): void {
    try {
      const entries = readdirSync(dir)

      for (const entry of entries) {
        const fullPath = join(dir, entry)
        const stat = statSync(fullPath)

        if (stat.isDirectory()) {
          // Skip node_modules and .next directories
          if (!["node_modules", ".next", ".git"].includes(entry)) {
            this.scanDirectory(fullPath)
          }
        } else if (this.isCodeFile(fullPath)) {
          this.scanFile(fullPath)
        }
      }
    } catch (error) {
      console.warn(`Warning: Could not scan directory ${dir}:`, error.message)
    }
  }

  private isCodeFile(filePath: string): boolean {
    const ext = extname(filePath)
    return [".ts", ".tsx", ".js", ".jsx"].includes(ext)
  }

  private scanFile(filePath: string): void {
    try {
      const content = readFileSync(filePath, "utf-8")
      const lines = content.split("\n")

      lines.forEach((line, index) => {
        // Look for t('key') or t("key") patterns
        const matches = line.matchAll(/t$$['"`]([^'"`]+)['"`]$$/g)

        for (const match of matches) {
          const key = match[1]
          this.usedKeys.add(key)
        }
      })
    } catch (error) {
      console.warn(`Warning: Could not read file ${filePath}:`, error.message)
    }
  }

  private analyzeLocale(locale: string): LocaleAnalysis {
    const dictionary = this.dictionaries[locale]
    if (!dictionary) {
      return {
        locale,
        totalKeys: 0,
        missingKeys: Array.from(this.usedKeys),
        unusedKeys: [],
        coverage: 0,
      }
    }

    const localeKeys = new Set<string>()
    this.collectKeysFlat(dictionary, "", localeKeys)

    const missingKeys = Array.from(this.usedKeys).filter((key) => !localeKeys.has(key))
    const unusedKeys = Array.from(localeKeys).filter((key) => !this.usedKeys.has(key))

    const coverage =
      this.usedKeys.size > 0 ? ((this.usedKeys.size - missingKeys.length) / this.usedKeys.size) * 100 : 100

    return {
      locale,
      totalKeys: localeKeys.size,
      missingKeys,
      unusedKeys,
      coverage: Math.round(coverage * 100) / 100,
    }
  }

  private collectKeysFlat(obj: any, prefix: string, keys: Set<string>): void {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key

      if (typeof value === "object" && value !== null) {
        this.collectKeysFlat(value, fullKey, keys)
      } else {
        keys.add(fullKey)
      }
    }
  }

  public generateReport(): void {
    console.log(chalk.blue("🌐 Internationalization Verification Report\n"))

    const analyses: LocaleAnalysis[] = this.locales.map((locale) => this.analyzeLocale(locale))

    // Summary table
    console.log(chalk.green("📊 Translation Coverage Summary:"))
    console.log()

    const maxLocaleLength = Math.max(...this.locales.map((l) => l.length), 6)

    // Table header
    console.log(
      chalk.bold("Locale".padEnd(maxLocaleLength + 2)) +
        chalk.bold("Total Keys".padEnd(12)) +
        chalk.bold("Missing".padEnd(10)) +
        chalk.bold("Unused".padEnd(10)) +
        chalk.bold("Coverage"),
    )
    console.log("-".repeat(maxLocaleLength + 50))

    // Table rows
    analyses.forEach((analysis) => {
      const coverageColor = analysis.coverage >= 100 ? chalk.green : analysis.coverage >= 90 ? chalk.yellow : chalk.red

      console.log(
        chalk.white(analysis.locale.padEnd(maxLocaleLength + 2)) +
          chalk.gray(analysis.totalKeys.toString().padEnd(12)) +
          (analysis.missingKeys.length > 0 ? chalk.red : chalk.green)(
            analysis.missingKeys.length.toString().padEnd(10),
          ) +
          (analysis.unusedKeys.length > 0 ? chalk.yellow : chalk.green)(
            analysis.unusedKeys.length.toString().padEnd(10),
          ) +
          coverageColor(`${analysis.coverage}%`),
      )
    })

    console.log()

    // Detailed analysis
    analyses.forEach((analysis) => {
      this.displayLocaleDetails(analysis)
    })

    // Overall status
    this.displayOverallStatus(analyses)
  }

  private displayLocaleDetails(analysis: LocaleAnalysis): void {
    console.log(chalk.blue(`📋 ${analysis.locale.toUpperCase()} Locale Details:`))

    if (analysis.missingKeys.length > 0) {
      console.log(chalk.red(`   Missing Keys (${analysis.missingKeys.length}):`))
      analysis.missingKeys.slice(0, 10).forEach((key) => {
        console.log(chalk.red(`     - ${key}`))
      })
      if (analysis.missingKeys.length > 10) {
        console.log(chalk.red(`     ... and ${analysis.missingKeys.length - 10} more`))
      }
    }

    if (analysis.unusedKeys.length > 0) {
      console.log(chalk.yellow(`   Unused Keys (${analysis.unusedKeys.length}):`))
      analysis.unusedKeys.slice(0, 5).forEach((key) => {
        console.log(chalk.yellow(`     - ${key}`))
      })
      if (analysis.unusedKeys.length > 5) {
        console.log(chalk.yellow(`     ... and ${analysis.unusedKeys.length - 5} more`))
      }
    }

    if (analysis.missingKeys.length === 0 && analysis.unusedKeys.length === 0) {
      console.log(chalk.green("   ✅ Perfect! No missing or unused keys."))
    }

    console.log()
  }

  private displayOverallStatus(analyses: LocaleAnalysis[]): void {
    const allPerfect = analyses.every((a) => a.coverage === 100 && a.unusedKeys.length === 0)
    const averageCoverage = analyses.reduce((sum, a) => sum + a.coverage, 0) / analyses.length

    console.log(chalk.blue("🎯 Overall Status:"))

    if (allPerfect) {
      console.log(chalk.green("   ✅ Perfect! All locales have 100% coverage with no unused keys."))
    } else {
      console.log(chalk.yellow(`   ⚠️  Average coverage: ${Math.round(averageCoverage)}%`))

      const needsWork = analyses.filter((a) => a.coverage < 100 || a.unusedKeys.length > 0)
      console.log(chalk.yellow(`   📝 Locales needing attention: ${needsWork.map((a) => a.locale).join(", ")}`))
    }

    console.log()
    console.log(chalk.blue("💡 Recommendations:"))

    analyses.forEach((analysis) => {
      if (analysis.missingKeys.length > 0) {
        console.log(chalk.yellow(`   - Add missing keys to ${analysis.locale}.json`))
      }
      if (analysis.unusedKeys.length > 0) {
        console.log(chalk.yellow(`   - Remove unused keys from ${analysis.locale}.json or use them in code`))
      }
    })

    if (allPerfect) {
      console.log(chalk.green("   🎉 No action needed - all translations are perfect!"))
    }
  }
}

// Run if called directly
if (require.main === module) {
  const verifier = new I18nVerifier()
  verifier.generateReport()
}

export { I18nVerifier }
