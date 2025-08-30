"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Mountain } from "lucide-react"
import Navigation from "@/components/navigation"
import { useState, useEffect } from "react"

interface TourismItem {
  id: number
  name: string
  description: string
  image: string
  mapUrl: string
}

interface WisataPageProps {
  tourismData: TourismItem[]
  onNavigateToHome: () => void
  onNavigateToWisata: () => void
  onNavigateToUmkm: () => void
  onNavigateToLogin: () => void
}

export default function WisataPage({
  tourismData,
  onNavigateToHome,
  onNavigateToWisata,
  onNavigateToUmkm,
  onNavigateToLogin,
}: WisataPageProps) {
  const backgroundImages = [
    "/saung.jpg",
    "/beautiful-village-landscape-with-rice-fields.png",
    "/gunungsingkil.jpeg",
  ]

  const [currentBgIndex, setCurrentBgIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 5000) // Change every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation
        currentPage="wisata"
        onNavigateToHome={onNavigateToHome}
        onNavigateToWisata={onNavigateToWisata}
        onNavigateToUmkm={onNavigateToUmkm}
        onNavigateToLogin={onNavigateToLogin}
      />

      {/* Hero Section with Slideshow Background */}
      <section className="relative py-60 overflow-hidden">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentBgIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${image})`,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/50" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Destinasi Wisata
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/90 mb-12"
          >
            Jelajahi Keindahan Alam dan Budaya Desa Ciawijapura
          </motion.p>
        </div>
      </section>

      {/* Tourism Destinations */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12 text-primary"
          >
            Semua Destinasi Wisata
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {tourismData.map((tourism, index) => (
              <motion.div
                key={tourism.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <img
                      src={tourism.image || "/placeholder.svg"}
                      alt={tourism.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-3 text-primary flex items-center">
                        {tourism.name === "Gunung Singkil" ? <Mountain className="mr-2" /> : <Home className="mr-2" />}
                        {tourism.name}
                      </h3>
                      <p className="text-muted-foreground mb-4">{tourism.description}</p>
                      <iframe
                        src={tourism.mapUrl}
                        width="100%"
                        height="200"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        className="rounded-lg"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Desa Ciawijapura</h3>
              <p className="text-primary-foreground/80">
                Desa yang berkembang dengan tradisi dan inovasi untuk masa depan yang lebih baik.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Kontak</h3>
              <div className="space-y-2 text-primary-foreground/80">
                <p>Alamat: Desa Ciawijapura, Susukan Lebak, Cirebon</p>
                <p>Email: pemdescijap2018@gmail.com</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Jam Pelayanan</h3>
              <div className="space-y-2 text-primary-foreground/80">
                <p>Senin - Jumat: 08:00 - 17:00</p>
                <p>Sabtu: 08:00 - 12:00</p>
                <p>Minggu: Tutup</p>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/80">
            <p>&copy; 2025 Desa Ciawijapura. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
