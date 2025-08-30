"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Mountain, ChevronLeft, ChevronRight } from "lucide-react"
import Navigation from "@/components/navigation"

interface NewsItem {
  id: number
  title: string
  content: string
  image: string
}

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

interface TourismItem {
  id: number
  name: string
  description: string
  image: string
  mapUrl: string
}

interface HomePageProps {
  newsData: NewsItem[]
  umkmData: UmkmItem[]
  tourismData: TourismItem[]
  onNavigateToLogin: () => void
  onNavigateToHome: () => void
  onNavigateToWisata: () => void
  onNavigateToUmkm: () => void
}

export default function HomePage({
  newsData,
  umkmData,
  tourismData,
  onNavigateToLogin,
  onNavigateToHome,
  onNavigateToWisata,
  onNavigateToUmkm,
}: HomePageProps) {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0)
  const [currentBgIndex, setCurrentBgIndex] = useState(0)

  const backgroundImages = [
    "/ciawijapura.jpeg",
    "/traditional-indonesian-village-with-mountains.png",
    "/melonciawijapura1.jpeg",
    "/ciawi.jpeg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [backgroundImages.length])

  console.log("[v0] HomePage received newsData:", newsData.length, "items")
  console.log("[v0] HomePage received umkmData:", umkmData.length, "items")

const StaticCounter = ({ end, label }: { end?: number; label: string }) => {
  // fallback: kalau end undefined/null → jadikan 0
  const safeEnd = typeof end === "number" ? end : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="text-4xl font-bold text-white mb-2">
        {safeEnd.toLocaleString("id-ID")}
      </div>
      <div className="text-white/80">{label}</div>
    </motion.div>
  )
}




  const nextNews = () => {
    setCurrentNewsIndex((prev) => (prev + 1) % newsData.length)
  }

  const prevNews = () => {
    setCurrentNewsIndex((prev) => (prev - 1 + newsData.length) % newsData.length)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation
        currentPage="home"
        onNavigateToHome={onNavigateToHome}
        onNavigateToWisata={onNavigateToWisata}
        onNavigateToUmkm={onNavigateToUmkm}
        onNavigateToLogin={onNavigateToLogin}
      />

      {/* Hero Section with Background Slideshow */}
      <section className="relative py-41 overflow-hidden">
        <div className="absolute inset-0">
          {backgroundImages.map((bg, index) => (
            <motion.div
              key={index}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${bg})` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === currentBgIndex ? 1 : 0 }}
              transition={{ duration: 1 }}
            />
          ))}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Welcome To<p></p>Desa Ciawijapura
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/90 mb-12"
          >
            Desa yang Berkembang dengan Tradisi dan Inovasi
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <StaticCounter end={4416} label="Penduduk" />
            <StaticCounter end={1462} label="Kepala Keluarga" />
            <StaticCounter end={2155} label="Luas Wilayah (Ha)" />
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12 text-primary"
          >
            Berita Terkini
          </motion.h2>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-lg">
              <motion.div
                key={currentNewsIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-background p-6 rounded-lg shadow-lg"
              >
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <img
                    src={newsData[currentNewsIndex]?.image || "/placeholder.svg"}
                    alt={newsData[currentNewsIndex]?.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-primary">{newsData[currentNewsIndex]?.title}</h3>
                    <p className="text-muted-foreground">{newsData[currentNewsIndex]?.content}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <Button
                onClick={prevNews}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 bg-transparent"
                disabled={newsData.length <= 1}
              >
                <ChevronLeft className="w-4 h-4" />
                Sebelumnya
              </Button>

              <div className="flex space-x-2">
                {newsData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentNewsIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentNewsIndex ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>

              <Button
                onClick={nextNews}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 bg-transparent"
                disabled={newsData.length <= 1}
              >
                Selanjutnya
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tourism Preview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12 text-primary"
          >
            Destinasi Wisata
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {tourismData.slice(0, 2).map((tourism, index) => (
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
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-3 text-primary flex items-center">
                        {tourism.name === "Gunung Singkil" ? <Mountain className="mr-2" /> : <Home className="mr-2" />}
                        {tourism.name}
                      </h3>
                      <p className="text-muted-foreground mb-4">{tourism.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button onClick={onNavigateToWisata} size="lg">
              Lihat Semua Wisata
            </Button>
          </div>
        </div>
      </section>

      {/* UMKM Preview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12 text-primary"
          >
            UMKM Desa
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {umkmData.slice(0, 3).map((umkm, index) => (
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
                      <div className="space-y-1">
                        <div className="flex items-center text-sm text-primary">
                          <span className="font-medium">Kontak: {umkm.contact}</span>
                        </div>
                        {(umkm.facebook || umkm.instagram || umkm.tiktok) && (
                          <div className="space-y-1">
                            {umkm.facebook && (
                              <div className="flex items-center text-xs text-muted-foreground">
                                <span className="font-medium">Facebook: </span>
                                <span className="ml-1">{umkm.facebook}</span>
                              </div>
                            )}
                            {umkm.instagram && (
                              <div className="flex items-center text-xs text-muted-foreground">
                                <span className="font-medium">Instagram: </span>
                                <span className="ml-1">{umkm.instagram}</span>
                              </div>
                            )}
                            {umkm.tiktok && (
                              <div className="flex items-center text-xs text-muted-foreground">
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

          <div className="text-center mt-8">
            <Button onClick={onNavigateToUmkm} size="lg">
              Lihat Semua UMKM
            </Button>
          </div>
        </div>
      </section>

      {/* History Section with Parallax */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.1 }}
          className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] bg-cover bg-center bg-fixed"
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12 text-primary"
          >
            Sejarah Desa
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto bg-card/90 backdrop-blur p-8 rounded-lg shadow-lg"
          >
            <p className="text-lg leading-relaxed text-foreground mb-6">
              Desa Ciawijapura terletak di pinggir ruas jalur Sindanglaut-Ciawigajah, Kecamatan Susukanlebak, Kabupaten
              Cirebon. Desa ini menyimpan pesona sejarah masa lalu yang masih tersembunyi dan menjadi keunikan
              tersendiri bagi wilayah ini.
            </p>

            <h3 className="text-xl font-semibold mb-4 text-primary">Prasasti Bersejarah</h3>
            <p className="text-lg leading-relaxed text-foreground mb-6">
              Keistimewaan Desa Ciawijapura terletak pada keberadaan situs prasasti bertuliskan huruf Hanzi (huruf
              Bahasa Mandarin) yang tercetak di tiga batu besar. Prasasti ini terletak di bukit kecil arah selatan desa
              dan menjadi saksi bisu perjalanan sejarah yang panjang.
            </p>

            <p className="text-lg leading-relaxed text-foreground mb-6">
              Adanya prasasti ini menjadi keunikan tersendiri bagi Ciawijapura. Bila ditelaah dari segi geografis, desa
              ini bukan terletak di jalur utama perdagangan masa silam, sehingga keberadaan prasasti berbahasa Mandarin
              ini menarik untuk diteliti lebih dalam dan berpotensi menjadi salah satu destinasi wisata sejarah di
              Kabupaten Cirebon.
            </p>

            <h3 className="text-xl font-semibold mb-4 text-primary">Potensi Wisata Sejarah</h3>
            <p className="text-lg leading-relaxed text-foreground">
              Keberadaan prasasti bersejarah ini menjadikan Desa Ciawijapura memiliki potensi besar sebagai destinasi
              wisata sejarah dan budaya. Dengan pengembangan yang tepat, situs prasasti Ciawijapura dapat menjadi salah
              satu aset wisata sejarah yang berharga bagi Kabupaten Cirebon, sekaligus melestarikan warisan budaya untuk
              generasi mendatang.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision, Mission, Motto */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12 text-primary"
          >
            Visi, Misi & Motto
          </motion.h2>

          {/* Motto TERBAIK with letter animation */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h3 className="text-2xl font-semibold mb-4 text-primary">Motto Desa</h3>
            <div className="flex justify-center space-x-2 text-4xl font-bold text-primary">
              {["T", "E", "R", "B", "A", "I", "K"].map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="inline-block hover:scale-110 transition-transform cursor-default"
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            <p className="text-muted-foreground mt-2">
              Transparan, Efektif, Responsif, Bersih, Akuntabel, Inovatif, Kompetitif
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-background/50 p-6 rounded-lg"
            >
              <h3 className="text-xl font-semibold mb-4 text-primary">Visi</h3>
              <p className="text-foreground leading-relaxed">
                "Menjadikan Desa Ciawijapura lebih maju, berprestasi, berbudaya dan kreatif dalam rangka mewujudkan
                masyarakat yang sejahtera, mandiri dan bermartabat berdasarkan nilai-nilai agama, adat istiadat dan
                budaya lokal yang luhur."
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-background/50 p-6 rounded-lg"
            >
              <h3 className="text-xl font-semibold mb-4 text-primary">Misi</h3>
              <ol className="space-y-2 text-foreground">
                {[
                  "Meningkatkan kualitas pelayanan kepada masyarakat dengan menerapkan prinsip tata kelola pemerintahan yang baik",
                  "Meningkatkan pembangunan infrastruktur desa yang berkualitas dan berkelanjutan",
                  "Mengembangkan potensi ekonomi desa melalui pemberdayaan UMKM dan koperasi",
                  "Meningkatkan kualitas sumber daya manusia melalui pendidikan dan pelatihan",
                  "Mengembangkan sektor pariwisata berbasis kearifan lokal dan kelestarian lingkungan",
                  "Meningkatkan kesehatan masyarakat melalui program kesehatan preventif dan promotif",
                  "Melestarikan dan mengembangkan nilai-nilai budaya, adat istiadat dan kearifan lokal",
                  "Meningkatkan keamanan dan ketertiban masyarakat melalui partisipasi aktif warga",
                  "Mengembangkan sistem informasi dan komunikasi untuk transparansi pemerintahan",
                  "Membangun kemitraan strategis dengan berbagai pihak untuk kemajuan desa",
                ].map((mission, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    className="flex items-start"
                  >
                    <span className="text-primary font-semibold mr-2">{index + 1}.</span>
                    <span className="text-sm">{mission}</span>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Village Map */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12 text-primary"
          >
            Peta Desa Ciawijapura
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126801.23456789!2d108.59136!3d-6.85429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f2e8b8b8b8b8b%3A0x1234567890123456!2sCiawijapura%2C%20Susukan%20Lebak%2C%20Cirebon%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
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
