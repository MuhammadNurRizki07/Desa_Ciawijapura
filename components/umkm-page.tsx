"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import Navigation from "@/components/navigation"

interface UmkmItem {
  id: number
  name: string
  description: string
  image: string
  contact: string
  facebook?: string
  instagram?: string
  tiktok?: string
}

interface UmkmPageProps {
  umkmData: UmkmItem[]
  onNavigateToHome: () => void
  onNavigateToWisata: () => void
  onNavigateToUmkm: () => void
  onNavigateToLogin: () => void
}

export default function UmkmPage({
  umkmData,
  onNavigateToHome,
  onNavigateToWisata,
  onNavigateToUmkm,
  onNavigateToLogin,
}: UmkmPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation
        currentPage="umkm"
        onNavigateToHome={onNavigateToHome}
        onNavigateToWisata={onNavigateToWisata}
        onNavigateToUmkm={onNavigateToUmkm}
        onNavigateToLogin={onNavigateToLogin}
      />

      {/* Hero Section without Background Image */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-primary mb-6"
          >
            UMKM Desa
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground mb-12"
          >
            Usaha Mikro, Kecil, dan Menengah Desa Ciawijapura
          </motion.p>
        </div>
      </section>

      {/* UMKM Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12 text-primary"
          >
            Semua UMKM Desa
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {umkmData.map((umkm, index) => (
              <motion.div
                key={umkm.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-0">
                    <img src={umkm.image || "/placeholder.svg"} alt={umkm.name} className="w-full h-48 object-cover" />
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-2 text-primary">{umkm.name}</h3>
                      <p className="text-muted-foreground mb-4">{umkm.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-primary">
                          <span className="font-medium">Kontak: {umkm.contact}</span>
                        </div>
                        {(umkm.facebook || umkm.instagram || umkm.tiktok) && (
                          <div className="space-y-1">
                            {umkm.facebook && (
                              <div className="flex items-center text-sm text-muted-foreground">
                                <span className="font-medium">Facebook: </span>
                                <span className="ml-1">{umkm.facebook}</span>
                              </div>
                            )}
                            {umkm.instagram && (
                              <div className="flex items-center text-sm text-muted-foreground">
                                <span className="font-medium">Instagram: </span>
                                <span className="ml-1">{umkm.instagram}</span>
                              </div>
                            )}
                            {umkm.tiktok && (
                              <div className="flex items-center text-sm text-muted-foreground">
                                <span className="font-medium">TikTok: </span>
                                <span className="ml-1">{umkm.tiktok}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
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
