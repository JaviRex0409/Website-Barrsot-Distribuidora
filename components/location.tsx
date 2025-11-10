"use client"

import { MapPin, Phone, Clock } from "lucide-react"

export default function Location() {
  return (
    <section id="ubicacion" className="w-full py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">Nuestra Ubicación</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ubicados en Mexicali con cobertura en Tijuana y otras zonas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-accent/10">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Dirección</h3>
                <p className="text-muted-foreground">
                  Av. del Vuelo 1038, Lago del Sol Residencial
                  <br />
                  Mexicali, Baja California, México
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-accent/10">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Teléfono</h3>
                <a
                  href="tel:+52-686-000-0000"
                  className="text-accent hover:text-primary font-semibold transition-colors"
                >
                  +52 686 000 0000
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-accent/10">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Horarios</h3>
                <p className="text-muted-foreground">
                  Lun - Vie: 9:00 AM - 6:00 PM
                  <br />
                  Sáb: 9:00 AM - 2:00 PM
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://maps.google.com/?q=Av+del+Vuelo+1038+Mexicali+BC"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              Abrir en Google Maps
            </a>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-border h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3380.7476043893373!2d-115.48!3d32.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80d5f2d0f0f0f0f1%3A0x0!2sMexicali%2C%20Baja%20California!5e0!3m2!1ses!2smx!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
