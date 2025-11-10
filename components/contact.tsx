"use client"

import type React from "react"

import { useState } from "react"
import { Mail, MessageSquare } from "lucide-react"

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
    privacy: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormState((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      })

      if (response.ok) {
        setSubmitMessage("¡Gracias! Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto pronto.")
        setFormState({
          name: "",
          company: "",
          email: "",
          phone: "",
          projectType: "",
          message: "",
          privacy: false,
        })
      } else {
        setSubmitMessage("Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.")
      }
    } catch (error) {
      setSubmitMessage("Error al enviar el mensaje. Por favor, contacta directamente.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contacto" className="w-full py-20 md:py-32 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fillRule="evenodd"%3E%3Cg fill="%23ffffff" fillOpacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Solicita tu Cotización</h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Cuéntanos sobre tu proyecto y nos pondremos en contacto para brindarte la mejor solución.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/20 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/90 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Tu nombre"
                />
              </div>

              {/* Company */}
              <div>
                <label htmlFor="company" className="block text-sm font-semibold text-white mb-2">
                  Empresa (opcional)
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formState.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/90 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Nombre de tu empresa"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                  Correo electrónico *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/90 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="tu@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/90 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="+52 686 000 0000"
                />
              </div>
            </div>

            {/* Project Type */}
            <div>
              <label htmlFor="projectType" className="block text-sm font-semibold text-white mb-2">
                Tipo de proyecto *
              </label>
              <select
                id="projectType"
                name="projectType"
                value={formState.projectType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/90 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">Selecciona un tipo</option>
                <option value="videovigilancia">Videovigilancia</option>
                <option value="control-acceso">Control de Acceso</option>
                <option value="alarmas">Sistemas de Alarma</option>
                <option value="perimetral">Seguridad Perimetral</option>
                <option value="monitoreo">Monitoreo 24/7</option>
                <option value="mantenimiento">Mantenimiento</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                Mensaje *
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-white/90 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                placeholder="Cuéntanos sobre tu proyecto..."
              />
            </div>

            {/* Privacy */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="privacy"
                name="privacy"
                checked={formState.privacy}
                onChange={handleChange}
                required
                className="mt-1 w-4 h-4 rounded cursor-pointer"
              />
              <label htmlFor="privacy" className="text-sm text-white/90">
                Acepto el{" "}
                <a href="#" className="text-accent hover:underline">
                  Aviso de Privacidad
                </a>{" "}
                y autorizo el uso de mis datos para contactarme.
              </label>
            </div>

            {/* Submit Message */}
            {submitMessage && (
              <div
                className={`p-4 rounded-lg ${submitMessage.includes("correctamente") ? "bg-green-500/20 text-green-100" : "bg-red-500/20 text-red-100"}`}
                role="alert"
                aria-live="polite"
              >
                {submitMessage}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Enviando..." : "Enviar cotización"}
            </button>
          </form>

          {/* Contact Methods */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-center text-white/80 mb-6">O contáctanos directamente:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="https://wa.me/526860000000?text=Hola%20Barrsot%2C%20me%20gustaría%20solicitar%20una%20cotización"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-2xl transition-colors"
              >
                <MessageSquare size={20} />
                WhatsApp
              </a>
              <a
                href="tel:+52-686-000-0000"
                className="flex items-center justify-center gap-3 bg-secondary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-2xl transition-colors"
              >
                <Mail size={20} />
                Llamar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
