"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import {
  BarChart3,
  Building2,
  Home,
  Settings,
  Users,
  MessageSquare,
  AudioWaveform,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
} from "lucide-react"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "@/components/ui/sidebar"
import { NavMain } from "@/components/admin/nav-main"
import { NavProjects } from "@/components/admin/nav-projects"
import { NavUser } from "@/components/admin/nav-user"
import { TeamSwitcher } from "@/components/admin/team-switcher"

// Real-time data hook simulation
function useRealtimeData() {
  const [data, setData] = React.useState({
    newLeads: 0,
    pendingVisits: 0,
    activeProposals: 0,
    notifications: 0,
  })

  React.useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setData((prev) => ({
        newLeads: Math.floor(Math.random() * 10) + 1,
        pendingVisits: Math.floor(Math.random() * 5) + 1,
        activeProposals: Math.floor(Math.random() * 8) + 1,
        notifications: Math.floor(Math.random() * 15) + 1,
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return data
}

// This is sample data.
const sidebarData = {
  user: {
    name: "Admin User",
    email: "admin@cliqueimovel.com",
    avatar: "/avatars/admin.jpg",
  },
  teams: [
    {
      name: "CliqueImóvel",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Imobiliária ABC",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Construtora XYZ",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/admin",
      icon: Home,
    },
    {
      title: "Imóveis",
      url: "#",
      icon: Building2,
      items: [
        {
          title: "Terceiros",
          url: "/admin/properties",
        },
        {
          title: "Lançamentos",
          url: "/admin/properties/launches",
        },
      ],
    },
    {
      title: "CRM",
      url: "#",
      icon: Users,
      items: [
        {
          title: "Leads",
          url: "/admin/crm/leads",
        },
        {
          title: "Contatos",
          url: "/admin/crm/contacts",
        },
        {
          title: "Visitas",
          url: "/admin/crm/visits",
        },
        {
          title: "Propostas",
          url: "/admin/crm/proposals",
        },
        {
          title: "Contratos",
          url: "/admin/crm/contracts",
        },
      ],
    },
    {
      title: "Comunicação",
      url: "#",
      icon: MessageSquare,
      items: [
        {
          title: "Campanhas",
          url: "/admin/communications",
        },
        {
          title: "Templates",
          url: "/admin/communications/templates",
        },
      ],
    },
    {
      title: "Relatórios",
      url: "/admin/reports",
      icon: BarChart3,
    },
    {
      title: "Sistema",
      url: "#",
      icon: Settings,
      items: [
        {
          title: "Dados Padrões",
          url: "/admin/data-management",
        },
        {
          title: "Configurações",
          url: "/admin/settings",
        },
        {
          title: "Gerenciamento",
          url: "/admin/management",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Vendas Ativas",
      url: "#",
      icon: Frame,
    },
    {
      name: "Leads Quentes",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Contratos Pendentes",
      url: "#",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const router = useRouter()
  const realtimeData = useRealtimeData()
  const [isLoading, setIsLoading] = React.useState(false)

  // Optimized navigation with prefetching
  const handleNavigation = React.useCallback(
    async (url: string) => {
      if (pathname === url) return

      setIsLoading(true)

      // Prefetch the route
      router.prefetch(url)

      // Simulate smooth transition
      await new Promise((resolve) => setTimeout(resolve, 100))

      router.push(url)
      setIsLoading(false)
    },
    [pathname, router],
  )

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/admin/auth/logout", {
        method: "POST",
      })

      if (response.ok) {
        router.push("/admin/login")
      }
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={sidebarData.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={sidebarData.navMain} />
        <NavProjects projects={sidebarData.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={sidebarData.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
