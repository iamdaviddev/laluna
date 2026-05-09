import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-light mb-4">◯ Laluna</h3>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.
            </p>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-light mb-4 text-base">Informações</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#" className="hover:text-primary-foreground transition">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">Produtos</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">Contato</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">Blog</a></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="font-light mb-4 text-base">Links Úteis</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#" className="hover:text-primary-foreground transition">FAQ</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">Termos de Serviço</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">Devoluções</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-light mb-4 text-base">Contato</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="tel:" className="hover:text-primary-foreground transition">(11) 1234-5678</a></li>
              <li><a href="mailto:" className="hover:text-primary-foreground transition">contact@laluna.com</a></li>
              <li>São Paulo, Brasil</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 py-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/70">
            © 2024 Laluna. Todos os direitos reservados.
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
