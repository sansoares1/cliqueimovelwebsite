"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Home, Search, Building, Heart, Phone, User } from "lucide-react"

const navigationItems = [
  {
    label: "Início",
    href: "/",
    icon: Home,
  },
  {
    label: "Explorar",
    href: "/mvp-explore",
    icon: Search,
  },
  {
    label: "Lançamentos",
    href: "/mvp-developments",
    icon: Building,
  },
  {
    label: "Favoritos",
    href: "/mvp-favorites",
    icon: Heart,
  },
  {
    label: "Contato",
    href: "/mvp-contact",
    icon: Phone,
  },
]

export function NavigationMvp() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <div
                className={`font-bold text-xl transition-colors duration-300 ${
                  isScrolled ? "text-gray-900" : "text-white"
                }`}
              >
                Clique Imóvel
              </div>
              <div
                className={`text-xs transition-colors duration-300 ${isScrolled ? "text-gray-600" : "text-white/80"}`}
              >
                Seu imóvel dos sonhos
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isActive
                      ? isScrolled
                        ? "bg-blue-100 text-blue-600"
                        : "bg-white/20 text-white"
                      : isScrolled
                        ? "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )
            })}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/mvp-contact">
              <Button
                variant="outline"
                size="sm"
                className={`transition-all duration-300 ${
                  isScrolled
                    ? "border-gray-300 text-gray-700 hover:bg-gray-100"
                    : "border-white/30 text-white hover:bg-white hover:text-gray-900"
                }`}
              >
                <Phone className="w-4 h-4 mr-2" />
                Falar Conosco
              </Button>
            </Link>

            <Link href="/mvp-explore">
              <Button
                size="sm"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Search className="w-4 h-4 mr-2" />
                Buscar Imóveis
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`md:hidden transition-colors duration-300 ${
                  isScrolled ? "text-gray-900 hover:bg-gray-100" : "text-white hover:bg-white/10"
                }`}
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-80 p-0">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                      <Home className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Clique Imóvel</div>
                      <div className="text-xs text-gray-600">Menu</div>
                    </div>
                  </div>
                </div>

                {/* Navigation Items */}
                <div className="flex-1 py-6">
                  {navigationItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className={`flex items-center gap-3 px-6 py-4 font-medium transition-colors duration-200 ${
                          isActive
                            ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                            : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                      </Link>
                    )
                  })}
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-gray-200 space-y-3">
                  <Link href="/mvp-contact" onClick={closeMenu}>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Phone className="w-4 h-4 mr-2" />
                      Falar Conosco
                    </Button>
                  </Link>

                  <Link href="/mvp-explore" onClick={closeMenu}>
                    <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-purple-600">
                      <Search className="w-4 h-4 mr-2" />
                      Buscar Imóveis
                    </Button>
                  </Link>

                  {/* Contact Info */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-600 space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        <span>(11) 3000-0000</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>contato@cliqueimovel.com</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
