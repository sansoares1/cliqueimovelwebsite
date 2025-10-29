import Link from "next/link"
import { Home, Phone, Mail, MapPin, Clock, Shield } from "lucide-react"

export function FooterMvp() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="font-bold text-xl text-white">Clique Imóvel</div>
                  <div className="text-sm text-gray-400">Seu imóvel dos sonhos</div>
                </div>
              </Link>

              <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
                Há mais de 15 anos conectando pessoas aos seus imóveis dos sonhos. Especialistas em lançamentos e
                propriedades premium em Portugal.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5 text-blue-400" />
                  <span>+351 21 000 0000</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-5 h-5 text-purple-400" />
                  <span>info@cliqueimovel.pt</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-red-400" />
                  <span>Av. da Liberdade, 123 - Lisboa</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Clock className="w-5 h-5 text-green-400" />
                  <span>Seg-Sex: 9h-19h | Sáb: 9h-14h</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Links Rápidos</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/mvp-explore" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Explorar Imóveis
                  </Link>
                </li>
                <li>
                  <Link href="/mvp-developments" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Lançamentos
                  </Link>
                </li>
                <li>
                  <Link href="/mvp-favorites" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Favoritos
                  </Link>
                </li>
                <li>
                  <Link href="/mvp-about" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Sobre Nós
                  </Link>
                </li>
                <li>
                  <Link href="/mvp-contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/mvp-privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="/mvp-terms" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Termos de Uso
                  </Link>
                </li>
                <li>
                  <Link href="/mvp-cookies" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Política de Cookies
                  </Link>
                </li>
                <li>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Shield className="w-4 h-4" />
                    <span>AMI: 12345</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © 2024 Clique Imóvel. Todos os direitos reservados.
            </div>
            <div className="text-gray-400 text-sm">Desenvolvido com ❤️ em Portugal</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
