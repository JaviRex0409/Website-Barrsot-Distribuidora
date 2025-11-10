import type React from "react"
import type { Metadata } from "next"
import { Poppins, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Barrsot Distribuidora",
  description:
    "Soluciones profesionales de videovigilancia, control de acceso y monitoreo 24/7 para residencial, comercial e industrial en Mexicali, B.C.",
  keywords: "cámaras seguridad, videovigilancia, sistemas de control, monitoreo, Mexicali",
  openGraph: {
    title: "Barrsot - Cámaras y Sistemas de Seguridad",
    description: "Protege lo que importa con tecnología de seguridad de confianza.",
    type: "website",
    url: "https://barrsot.mx",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barrsot - Cámaras y Sistemas de Seguridad",
    description: "Soluciones profesionales de seguridad para tu negocio y hogar.",
    images: ["/og-image.jpg"],
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0B1E3A",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${poppins.variable} ${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Barrsot",
              legalName: "DISTRIBUIDORA BARRSOT S. DE R.L. DE C.V.",
              identifier: "RFC: CPP-190930-KY1",
              image: "https://barrsot.mx/og-image.jpg",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Av. del Vuelo 1038, Lago del Sol Residencial",
                addressLocality: "Mexicali",
                addressRegion: "BC",
                addressCountry: "MX",
              },
              url: "https://barrsot.mx",
              telephone: "+52-686-000-0000",
              areaServed: ["Mexicali", "Tijuana", "Baja California"],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday"],
                  opens: "09:00",
                  closes: "14:00",
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  )
}
