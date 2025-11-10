"use client"

const sectors = [
  { name: "Residencial", icon: "🏠" },
  { name: "Comercio", icon: "🏪" },
  { name: "Industria", icon: "🏭" },
  { name: "Gobierno & C5", icon: "🏛️" },
  { name: "Educación", icon: "🎓" },
  { name: "Salud", icon: "⚕️" },
]

export default function Sectors() {
  return (
    <section id="sectores" className="w-full py-20 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">Sectores que Servimos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluciones personalizadas para cada industria, incluyendo integración con plataformas de streaming y
            sistemas CAD.
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {sectors.map((sector, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-border cursor-pointer group"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{sector.icon}</div>
              <h3 className="font-bold text-primary">{sector.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
