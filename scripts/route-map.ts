#!/usr/bin/env tsx

import { readdirSync, statSync, writeFileSync } from "fs"
import { join, relative } from "path"
import chalk from "chalk"

interface RouteInfo {
  path: string
  file: string
  type: "page" | "layout" | "loading" | "api" | "middleware"
  dynamic: boolean
  isAdmin: boolean
}

class RouteMapper {
  private routes: RouteInfo[] = []
  private appDir = join(process.cwd(), "app")

  constructor() {
    this.scanDirectory(this.appDir)
  }

  private scanDirectory(dir: string, routePath = ""): void {
    try {
      const entries = readdirSync(dir)

      for (const entry of entries) {
        const fullPath = join(dir, entry)
        const stat = statSync(fullPath)

        if (stat.isDirectory()) {
          // Handle special Next.js directory patterns
          let newRoutePath = routePath

          if (entry.startsWith("(") && entry.endsWith(")")) {
            // Route groups - don't add to path
            newRoutePath = routePath
          } else if (entry.startsWith("[") && entry.endsWith("]")) {
            // Dynamic routes
            newRoutePath = `${routePath}/${entry}`
          } else if (entry === "api") {
            // API routes
            newRoutePath = `${routePath}/api`
          } else {
            // Regular directories
            newRoutePath = `${routePath}/${entry}`
          }

          this.scanDirectory(fullPath, newRoutePath)
        } else if (stat.isFile()) {
          this.processFile(fullPath, routePath, entry)
        }
      }
    } catch (error) {
      console.warn(`Warning: Could not scan directory ${dir}:`, error.message)
    }
  }

  private processFile(fullPath: string, routePath: string, filename: string): void {
    const relativePath = relative(this.appDir, fullPath)

    // Determine file type
    let type: RouteInfo["type"] = "page"
    if (filename === "layout.tsx" || filename === "layout.ts") {
      type = "layout"
    } else if (filename === "loading.tsx" || filename === "loading.ts") {
      type = "loading"
    } else if (filename === "route.ts" || filename === "route.tsx") {
      type = "api"
    } else if (filename === "middleware.ts" || filename === "middleware.tsx") {
      type = "middleware"
    } else if (filename !== "page.tsx" && filename !== "page.ts") {
      // Skip non-route files
      return
    }

    // Check if route is dynamic
    const dynamic = routePath.includes("[") && routePath.includes("]")

    // Check if route is protected (admin routes)
    const isAdmin = routePath.includes("/admin")

    // Clean up route path
    let cleanPath = routePath || "/"
    if (cleanPath !== "/" && cleanPath.endsWith("/")) {
      cleanPath = cleanPath.slice(0, -1)
    }

    this.routes.push({
      path: cleanPath,
      file: relativePath,
      type,
      dynamic,
      isAdmin,
    })
  }

  public generateReport(): void {
    console.log(chalk.blue("🗺️  Next.js Route Analysis\n"))

    // Sort routes by path
    this.routes.sort((a, b) => a.path.localeCompare(b.path))

    // Group routes by type
    const routesByType = this.routes.reduce(
      (acc, route) => {
        if (!acc[route.type]) acc[route.type] = []
        acc[route.type].push(route)
        return acc
      },
      {} as Record<string, RouteInfo[]>,
    )

    // Display summary
    console.log(chalk.green("📊 Route Summary:"))
    console.log(`   Total Routes: ${this.routes.length}`)
    Object.entries(routesByType).forEach(([type, routes]) => {
      console.log(`   ${type.charAt(0).toUpperCase() + type.slice(1)} Routes: ${routes.length}`)
    })
    console.log()

    // Display detailed route table
    console.log(chalk.green("📋 Route Details:"))
    console.log()

    const maxPathLength = Math.max(...this.routes.map((r) => r.path.length), 10)
    const maxFileLength = Math.max(...this.routes.map((r) => r.file.length), 10)

    // Table header
    console.log(
      chalk.bold("Path".padEnd(maxPathLength + 2)) +
        chalk.bold("File".padEnd(maxFileLength + 2)) +
        chalk.bold("Type".padEnd(12)) +
        chalk.bold("Dynamic".padEnd(10)) +
        chalk.bold("Admin"),
    )
    console.log("-".repeat(maxPathLength + maxFileLength + 40))

    // Table rows
    this.routes.forEach((route) => {
      const pathColor = route.isAdmin ? chalk.red : route.dynamic ? chalk.yellow : chalk.white
      const typeColor = route.type === "api" ? chalk.blue : route.type === "page" ? chalk.green : chalk.gray

      console.log(
        pathColor(route.path.padEnd(maxPathLength + 2)) +
          chalk.gray(route.file.padEnd(maxFileLength + 2)) +
          typeColor(route.type.padEnd(12)) +
          (route.dynamic ? chalk.yellow("Yes") : chalk.gray("No")).padEnd(10) +
          (route.isAdmin ? chalk.red("Yes") : chalk.gray("No")),
      )
    })

    console.log()

    // Display route analysis
    this.displayAnalysis(routesByType)

    // Generate JSON output
    this.generateJSON()
  }

  private displayAnalysis(routesByType: Record<string, RouteInfo[]>): void {
    console.log(chalk.green("🔍 Route Analysis:"))

    // Dynamic routes analysis
    const dynamicRoutes = this.routes.filter((r) => r.dynamic)
    console.log(`   Dynamic Routes: ${dynamicRoutes.length}`)
    dynamicRoutes.forEach((route) => {
      console.log(`     ${chalk.yellow(route.path)} → ${route.file}`)
    })

    // Admin routes analysis
    const adminRoutes = this.routes.filter((r) => r.isAdmin)
    console.log(`   Admin Routes: ${adminRoutes.length}`)

    // API routes analysis
    const apiRoutes = routesByType.api || []
    console.log(`   API Endpoints: ${apiRoutes.length}`)
    apiRoutes.forEach((route) => {
      console.log(`     ${chalk.blue(route.path)} → ${route.file}`)
    })

    console.log()
  }

  private generateJSON(): void {
    const output = {
      summary: {
        totalRoutes: this.routes.length,
        dynamicRoutes: this.routes.filter((r) => r.dynamic).length,
        adminRoutes: this.routes.filter((r) => r.isAdmin).length,
        apiRoutes: this.routes.filter((r) => r.type === "api").length,
        pageRoutes: this.routes.filter((r) => r.type === "page").length,
      },
      routes: this.routes,
      generatedAt: new Date().toISOString(),
    }

    writeFileSync("routes.json", JSON.stringify(output, null, 2))
    console.log(chalk.green("✅ Route map saved to routes.json"))
  }
}

// Run if called directly
if (require.main === module) {
  const mapper = new RouteMapper()
  mapper.generateReport()
}

export { RouteMapper }
