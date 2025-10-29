"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/clique-imovel-logo-horizontal.png"
              alt="Clique Imóvel - O seu imóvel a um clique de distância"
              width={180}
              height={60}
              priority
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/explore" className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors">
              Explorar
            </Link>
            <Link href="/developments" className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors">
              Empreendimentos
            </Link>
            <Link href="/services" className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors">
              Serviços
            </Link>
            <Link href="/about" className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors">
              Sobre Nós
            </Link>
            <Link href="/contact" className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors">
              Contacto
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              className="bg-gradient-to-r from-[#cf2643] to-[#e63946] hover:from-[#b91c3c] hover:to-[#cf2643] text-white font-semibold"
              asChild
            >
              <Link href="/explore">Encontrar Imóvel</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#1d2972] hover:text-[#cf2643] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/explore"
                className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Explorar
              </Link>
              <Link
                href="/developments"
                className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Empreendimentos
              </Link>
              <Link
                href="/services"
                className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Serviços
              </Link>
              <Link
                href="/about"
                className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre Nós
              </Link>
              <Link
                href="/contact"
                className="text-[#1d2972] hover:text-[#cf2643] font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </Link>
              <Button
                className="bg-gradient-to-r from-[#cf2643] to-[#e63946] hover:from-[#b91c3c] hover:to-[#cf2643] text-white font-semibold w-full"
                asChild
              >
                <Link href="/explore" onClick={() => setIsMenuOpen(false)}>
                  Encontrar Imóvel
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
