"use client"

import { useState } from "react"
import Image from "next/image"

const galleryItems = [
  {
    id: 1,
    title: "Cámaras IP Profesionales",
    category: "Videovigilancia",
    image: "/camaras-seguridad-profesionales-ip.jpg",
  },
  {
    id: 2,
    title: "Centro de Monitoreo",
    category: "Monitoreo",
    image: "/centro-control-monitoreo-24-7.jpg",
  },
  {
    id: 3,
    title: "Sistema de Control de Acceso",
    category: "Control de Acceso",
    image: "/sistema-control-acceso-biometrico.jpg",
  },
  {
    id: 4,
    title: "Instalación de Cámaras",
    category: "Instalación",
    image: "/instalacion-camaras-seguridad-edificio.jpg",
  },
  {
    id: 5,
    title: "Alarmas de Intrusión",
    category: "Alarmas",
    image: "/sistema-alarma-seguridad-intrusi-n.jpg",
  },
  {
    id: 6,
    title: "Perímetro de Seguridad",
    category: "Perímetro",
    image: "/cerca-electrica-perimetro-seguridad.jpg",
  },
]

const categories = ["Todos", "Videovigilancia", "Monitoreo", "Control de Acceso", "Instalación", "Alarmas", "Perímetro"]

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")

  const filteredItems =
    selectedCategory === "Todos" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <section id="galeria" className="w-full py-20 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">Galería de Proyectos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visualiza la calidad de nuestros trabajos y proyectos realizados en diversos sectores
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-white text-foreground border-2 border-border hover:border-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-64 md:h-72"
            >
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-white text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-200 text-sm">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a href="#contacto" className="btn-primary inline-block">
            Ver más proyectos
          </a>
        </div>
      </div>
    </section>
  )
}
