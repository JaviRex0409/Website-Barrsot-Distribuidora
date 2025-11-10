"use client"

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-primary text-white border-t border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center font-bold text-primary text-lg">
                B
              </div>
              <span className="font-bold text-lg">Barrsot</span>
            </div>
            <p className="text-blue-100 text-sm mb-4">Soluciones de seguridad confiables para tu negocio y hogar.</p>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-secondary/30 p-2 rounded-lg hover:bg-accent hover:text-primary transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="bg-secondary/30 p-2 rounded-lg hover:bg-accent hover:text-primary transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="bg-secondary/30 p-2 rounded-lg hover:bg-accent hover:text-primary transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="bg-secondary/30 p-2 rounded-lg hover:bg-accent hover:text-primary transition-colors"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Enlaces</h4>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-blue-100 hover:text-accent transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="text-blue-100 hover:text-accent transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#sectores" className="text-blue-100 hover:text-accent transition-colors">
                  Sectores
                </a>
              </li>
              <li>
                <a href="#ubicacion" className="text-blue-100 hover:text-accent transition-colors">
                  Ubicación
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-blue-100 hover:text-accent transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-100 hover:text-accent transition-colors">
                  Aviso de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-accent transition-colors">
                  Términos de Servicio
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-accent transition-colors">
                  Cookies
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-accent transition-colors">
                  Soporte
                </a>
              </li>
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Información</h4>
            <p className="text-blue-100 text-sm mb-3">
              <strong>Razón Social:</strong>
              <br />
              DISTRIBUIDORA BARRSOT S. DE R.L. DE C.V.
            </p>
            <p className="text-blue-100 text-sm">
              <strong>RFC:</strong>
              <br />
              CPP-190930-KY1
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-secondary/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-100 text-sm">© {currentYear} Barrsot. Todos los derechos reservados.</p>
            <p className="text-blue-100 text-sm">Diseñado y desarrollado con ❤️</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
