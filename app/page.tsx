"use client"

import { useState, useEffect } from "react"
import HomePage from "@/components/home-page"
import WisataPage from "@/components/wisata-page"
import UmkmPage from "@/components/umkm-page"
import LoginPage from "@/components/login-page"
import AdminPanel from "@/components/admin-panel"

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "wisata" | "umkm" | "login" | "admin">("home")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const [tourismData, setTourismData] = useState([
    {
      id: 1,
      name: "Gunung Singkil",
      description: "Destinasi wisata alam dengan pemandangan yang menakjubkan dan udara yang sejuk.",
      image: "/placeholder.svg?height=250&width=400",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.5!2d108.596879!3d-6.861694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f2e8b8b8b8b8b%3A0x5555555555555555!2sGunung%20Singkil!5e0!3m2!1sen!2sid!4v1234567890",
    },
    {
      id: 2,
      name: "Saung Tani",
      description: "Tempat wisata budaya yang menampilkan kehidupan tradisional petani desa.",
      image: "/placeholder.svg?height=250&width=400",
      mapUrl:
        "https://www.google.com/maps/place/saung+tani+ciawijapura/@-6.8586899,108.5863764,17z/data=!4m6!3m5!1s0x2e6f1b638146a0a3:0x97ef4aa9e5eeb3a0!8m2!3d-6.8586952!4d108.5889513!16s%2Fg%2F11kqrj1yyt?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D",
    },
  ])

  const [newsData, setNewsData] = useState([
    {
      id: 1,
      title: "Pembangunan Jalan Desa Tahap 2 Dimulai",
      content: "Pemerintah desa memulai pembangunan jalan tahap 2 untuk meningkatkan akses transportasi warga.",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 2,
      title: "Festival Budaya Desa Ciawijapura 2025",
      content: "Akan diselenggarakan festival budaya tahunan dengan berbagai pertunjukan seni tradisional.",
      image: "/placeholder.svg?height=200&width=300",
    },
  ])

  const [umkmData, setUmkmData] = useState([
    {
      id: 1,
      name: "Warung Bu Sari",
      description: "Warung makan tradisional dengan menu khas desa",
      image: "/placeholder.svg?height=200&width=300",
      contact: "0812-3456-7890",
      facebook: "",
      instagram: "",
      tiktok: "",
    },
    {
      id: 2,
      name: "Kerajinan Bambu Pak Joko",
      description: "Kerajinan tangan dari bambu berkualitas tinggi",
      image: "/placeholder.svg?height=200&width=300",
      contact: "0813-4567-8901",
      facebook: "",
      instagram: "",
      tiktok: "",
    },
  ])

  useEffect(() => {
    const savedTourismData = localStorage.getItem("tourismData")
    const savedNewsData = localStorage.getItem("newsData")
    const savedUmkmData = localStorage.getItem("umkmData")

    if (savedTourismData) {
      setTourismData(JSON.parse(savedTourismData))
    }
    if (savedNewsData) {
      setNewsData(JSON.parse(savedNewsData))
    }
    if (savedUmkmData) {
      setUmkmData(JSON.parse(savedUmkmData))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("tourismData", JSON.stringify(tourismData))
  }, [tourismData])

  useEffect(() => {
    localStorage.setItem("newsData", JSON.stringify(newsData))
  }, [newsData])

  useEffect(() => {
    localStorage.setItem("umkmData", JSON.stringify(umkmData))
  }, [umkmData])

  const handleLogin = (password: string) => {
    if (password === "Desaciawijapura2025") {
      setIsAuthenticated(true)
      setCurrentPage("admin")
      return true
    }
    return false
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentPage("home")
  }

  const navigateToLogin = () => setCurrentPage("login")
  const navigateToHome = () => setCurrentPage("home")
  const navigateToWisata = () => setCurrentPage("wisata")
  const navigateToUmkm = () => setCurrentPage("umkm")

  if (currentPage === "login") {
    return <LoginPage onLogin={handleLogin} onBackToHome={navigateToHome} />
  }

  if (currentPage === "admin" && isAuthenticated) {
    return (
      <AdminPanel
        newsData={newsData}
        setNewsData={setNewsData}
        umkmData={umkmData}
        setUmkmData={setUmkmData}
        tourismData={tourismData}
        setTourismData={setTourismData}
        onLogout={handleLogout}
      />
    )
  }

  if (currentPage === "wisata") {
    return (
      <WisataPage
        tourismData={tourismData}
        onNavigateToHome={navigateToHome}
        onNavigateToWisata={navigateToWisata}
        onNavigateToUmkm={navigateToUmkm}
        onNavigateToLogin={navigateToLogin}
      />
    )
  }

  if (currentPage === "umkm") {
    return (
      <UmkmPage
        umkmData={umkmData}
        onNavigateToHome={navigateToHome}
        onNavigateToWisata={navigateToWisata}
        onNavigateToUmkm={navigateToUmkm}
        onNavigateToLogin={navigateToLogin}
      />
    )
  }

  return (
    <HomePage
      newsData={newsData}
      umkmData={umkmData}
      tourismData={tourismData}
      onNavigateToLogin={navigateToLogin}
      onNavigateToHome={navigateToHome}
      onNavigateToWisata={navigateToWisata}
      onNavigateToUmkm={navigateToUmkm}
    />
  )
}
