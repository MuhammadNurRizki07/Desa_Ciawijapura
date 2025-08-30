"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface NavigationProps {
  currentPage: string
  onNavigateToHome: () => void
  onNavigateToWisata: () => void
  onNavigateToUmkm: () => void
  onNavigateToLogin: () => void
}

export default function Navigation({
  currentPage,
  onNavigateToHome,
  onNavigateToWisata,
  onNavigateToUmkm,
  onNavigateToLogin,
}: NavigationProps) {
  const isTransparent = currentPage === "home" || currentPage === "wisata"

  return (
    <header
      className={`sticky top-0 z-50 border-b ${
        isTransparent
          ? "bg-transparent backdrop-blur-md supports-[backdrop-filter]:bg-black/10"
          : "bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-2xl font-bold cursor-pointer ${isTransparent ? "text-white" : "text-primary"}`}
            onClick={onNavigateToHome}
          >
            Desa Ciawijapura
          </motion.h1>

          <nav className="hidden md:flex space-x-4">
            <Button
              variant={currentPage === "home" ? "default" : "ghost"}
              onClick={onNavigateToHome}
              className={isTransparent && currentPage !== "home" ? "text-white hover:bg-white/20" : ""}
            >
              Beranda
            </Button>
            <Button
              variant={currentPage === "wisata" ? "default" : "ghost"}
              onClick={onNavigateToWisata}
              className={isTransparent && currentPage !== "wisata" ? "text-white hover:bg-white/20" : ""}
            >
              Wisata
            </Button>
            <Button
              variant={currentPage === "umkm" ? "default" : "ghost"}
              onClick={onNavigateToUmkm}
              className={isTransparent && currentPage !== "UMKM" ? "text-white hover:bg-white/20" : ""}
            >
              UMKM
            </Button>
          </nav>
        </div>

        <Button
          onClick={onNavigateToLogin}
          variant={currentPage === "ADMIN LOGIN" ? "default" : "ghost"}
          className={isTransparent  ? "text-white border-white hover:bg-white/50" : ""}
        >
          Admin Login
        </Button>
      </div>
    </header>
  )
}
