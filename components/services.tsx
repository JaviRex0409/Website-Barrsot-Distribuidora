"use client"

import { Eye, Lock, AlertCircle, Zap, Clock, Wrench } from "lucide-react"

const services = [
  {
    icon: Eye,
    title: "Videovigilancia IP",
    description:
      "Cámaras de alta definición con analítica de video e integración con sistemas inteligentes para protección 24/7.",
  },
  {
    icon: Lock,
    title: "Control de Acceso",
    description: "Sistemas biométricos y de tarjeta para gestionar acceso a áreas restringidas con registro detallado.",
  },
  {
    icon: AlertCircle,
    title: "Alarmas e Intrusión",
    description: "Sistemas avanzados de detección con respuesta inmediata y alertas en tiempo real a tu dispositivo.",
  },
  {
    icon: Zap,
    title: "Perímetro de Seguridad",
    description: "Cercas eléctricas, sensores de movimiento y sistemas perimetrales para protección integral.",
  },
  {
    icon: Clock,
    title: "Monitoreo 24/7",
    description: "Centro de control disponible las 24 horas con respuesta rápida ante cualquier incidente.",
  },
  {
    icon: Wrench,
    title: "Mantenimiento",
    description: "Servicios preventivos y correctivos para garantizar el óptimo funcionamiento de tus sistemas.",
  },
]

export default function Services() {
  return (
    <section id="servicios" className="w-full py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Desde el diagnóstico hasta el soporte continuo, implementamos soluciones robustas y escalables adaptadas a
            tus necesidades.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-muted p-8 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-border group"
              >
                <div className="mb-4 p-4 bg-accent/10 rounded-xl w-fit group-hover:bg-accent/20 transition-colors">
                  <Icon size={32} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <a
                  href="#contacto"
                  className="text-accent hover:text-primary font-semibold inline-flex items-center gap-2 group/link"
                >
                  Solicitar cotización
                  <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
