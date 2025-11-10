"use client"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Services from "@/components/services"
import Gallery from "@/components/gallery"
import Sectors from "@/components/sectors"
import Location from "@/components/location"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="w-full bg-background">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <Sectors />
      <Location />
      <Contact />
      <Footer />
    </div>
  )
}
