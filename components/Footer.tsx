import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Twitter, Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#1d2972] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Image
              src="/clique-imovel-logo-horizontal.png"
              alt="Clique Imóvel"
              width={180}
              height={60}
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="text-gray-300 text-sm leading-relaxed">
              A maior plataforma imobiliária de Portugal. Encontre o seu imóvel ideal com apenas um clique.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://facebook.com"
                className="text-gray-400 hover:text-[#cf2643] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="https://instagram.com"
                className="text-gray-400 hover:text-[#cf2643] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="https://linkedin.com"
                className="text-gray-400 hover:text-[#cf2643] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="https://twitter.com"
                className="text-gray-400 hover:text-[#cf2643] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#cf2643] font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/explore" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Explorar Imóveis
                </Link>
              </li>
              <li>
                <Link href="/developments" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Empreendimentos
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#cf2643] font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/buy" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Comprar Imóvel
                </Link>
              </li>
              <li>
                <Link href="/services/sell" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Vender Imóvel
                </Link>
              </li>
              <li>
                <Link href="/services/rent" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Arrendar
                </Link>
              </li>
              <li>
                <Link href="/services/evaluation" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Avaliação Gratuita
                </Link>
              </li>
              <li>
                <Link href="/services/financing" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Financiamento
                </Link>
              </li>
              <li>
                <Link href="/services/legal" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Apoio Jurídico
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#cf2643] font-semibold mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-[#cf2643] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">+351 21 123 4567</p>
                  <p className="text-gray-300 text-sm">+351 91 234 5678</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-[#cf2643] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">info@cliqueimovel.com</p>
                  <p className="text-gray-300 text-sm">vendas@cliqueimovel.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#cf2643] mt-0.5 flex-shrink-0" />
                <p className="text-gray-300 text-sm">
                  Avenida da Liberdade, 123
                  <br />
                  1250-096 Lisboa, Portugal
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-[#cf2643] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">Segunda a Sexta: 9h - 19h</p>
                  <p className="text-gray-300 text-sm">Sábado: 9h - 17h</p>
                  <p className="text-gray-300 text-sm">Domingo: Fechado</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">© 2024 Clique Imóvel. Todos os direitos reservados.</p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
                Política de Privacidade
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">
                Termos de Uso
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors text-sm">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
