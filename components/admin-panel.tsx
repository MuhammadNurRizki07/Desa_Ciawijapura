"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LogOut, Plus, Edit, Trash2, Newspaper, Store, BarChart3, Save, X, Upload, Mountain } from "lucide-react"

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

interface AdminPanelProps {
  newsData: NewsItem[]
  setNewsData: (data: NewsItem[]) => void
  umkmData: UmkmItem[]
  setUmkmData: (data: UmkmItem[]) => void
  tourismData: TourismItem[]
  setTourismData: (data: TourismItem[]) => void
  onLogout: () => void
}

export default function AdminPanel({
  newsData,
  setNewsData,
  umkmData,
  setUmkmData,
  tourismData,
  setTourismData,
  onLogout,
}: AdminPanelProps) {
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null)
  const [editingUmkm, setEditingUmkm] = useState<UmkmItem | null>(null)
  const [editingTourism, setEditingTourism] = useState<TourismItem | null>(null)
  const [showNewsForm, setShowNewsForm] = useState(false)
  const [showUmkmForm, setShowUmkmForm] = useState(false)
  const [showTourismForm, setShowTourismForm] = useState(false)

  const newsImageInputRef = useRef<HTMLInputElement>(null)
  const umkmImageInputRef = useRef<HTMLInputElement>(null)
  const tourismImageInputRef = useRef<HTMLInputElement>(null)
  const [newsImagePreview, setNewsImagePreview] = useState<string>("")
  const [umkmImagePreview, setUmkmImagePreview] = useState<string>("")
  const [tourismImagePreview, setTourismImagePreview] = useState<string>("")

  const handleImageUpload = (file: File, setPreview: (url: string) => void) => {
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setPreview(result)
      }
      reader.readAsDataURL(file)
    }
  }

  // Animated counter for dashboard
  const AnimatedCounter = ({ end, label }: { end: number; label: string }) => {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="text-3xl font-bold text-primary mb-2">{end}</div>
        <div className="text-muted-foreground">{label}</div>
      </motion.div>
    )
  }

  // News CRUD functions
  const handleAddNews = (formData: FormData) => {
    const newNews: NewsItem = {
      id: Date.now(),
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      image: newsImagePreview || "/placeholder.svg?height=200&width=300",
    }
    console.log("[v0] Adding new news:", newNews)
    setNewsData([...newsData, newNews])
    setShowNewsForm(false)
    setNewsImagePreview("")
  }

  const handleEditNews = (formData: FormData) => {
    if (!editingNews) return
    const updatedNews = {
      ...editingNews,
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      image: newsImagePreview || editingNews.image,
    }
    console.log("[v0] Updating news:", updatedNews)
    setNewsData(newsData.map((news) => (news.id === editingNews.id ? updatedNews : news)))
    setEditingNews(null)
    setNewsImagePreview("")
  }

  const handleDeleteNews = (id: number) => {
    console.log("[v0] Deleting news with id:", id)
    setNewsData(newsData.filter((news) => news.id !== id))
  }

  // UMKM CRUD functions
  const handleAddUmkm = (formData: FormData) => {
    const newUmkm: UmkmItem = {
      id: Date.now(),
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      image: umkmImagePreview || "/placeholder.svg?height=200&width=300",
      contact: formData.get("contact") as string,
      facebook: formData.get("facebook") as string,
      instagram: formData.get("instagram") as string,
      tiktok: formData.get("tiktok") as string,
    }
    console.log("[v0] Adding new UMKM:", newUmkm)
    setUmkmData([...umkmData, newUmkm])
    setShowUmkmForm(false)
    setUmkmImagePreview("")
  }

  const handleEditUmkm = (formData: FormData) => {
    if (!editingUmkm) return
    const updatedUmkm = {
      ...editingUmkm,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      image: umkmImagePreview || editingUmkm.image,
      contact: formData.get("contact") as string,
      facebook: formData.get("facebook") as string,
      instagram: formData.get("instagram") as string,
      tiktok: formData.get("tiktok") as string,
    }
    console.log("[v0] Updating UMKM:", updatedUmkm)
    setUmkmData(umkmData.map((umkm) => (umkm.id === editingUmkm.id ? updatedUmkm : umkm)))
    setEditingUmkm(null)
    setUmkmImagePreview("")
  }

  const handleDeleteUmkm = (id: number) => {
    console.log("[v0] Deleting UMKM with id:", id)
    setUmkmData(umkmData.filter((umkm) => umkm.id !== id))
  }

  // Tourism CRUD functions
  const handleAddTourism = (formData: FormData) => {
    const newTourism: TourismItem = {
      id: Date.now(),
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      image: tourismImagePreview || "/placeholder.svg?height=250&width=400",
      mapUrl: formData.get("mapUrl") as string,
    }
    console.log("[v0] Adding new tourism destination:", newTourism)
    setTourismData([...tourismData, newTourism])
    setShowTourismForm(false)
    setTourismImagePreview("")
  }

  const handleEditTourism = (formData: FormData) => {
    if (!editingTourism) return
    const updatedTourism = {
      ...editingTourism,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      image: tourismImagePreview || editingTourism.image,
      mapUrl: formData.get("mapUrl") as string,
    }
    console.log("[v0] Updating tourism destination:", updatedTourism)
    setTourismData(tourismData.map((tourism) => (tourism.id === editingTourism.id ? updatedTourism : tourism)))
    setEditingTourism(null)
    setTourismImagePreview("")
  }

  const handleDeleteTourism = (id: number) => {
    console.log("[v0] Deleting tourism destination with id:", id)
    setTourismData(tourismData.filter((tourism) => tourism.id !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-primary"
          >
            Admin Panel - Desa Ciawijapura
          </motion.h1>
          <Button
            onClick={onLogout}
            variant="outline"
            className="text-destructive hover:text-destructive bg-transparent"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="news" className="flex items-center gap-2">
              <Newspaper className="w-4 h-4" />
              Kelola Berita
            </TabsTrigger>
            <TabsTrigger value="tourism" className="flex items-center gap-2">
              <Mountain className="w-4 h-4" />
              Kelola Wisata
            </TabsTrigger>
            <TabsTrigger value="umkm" className="flex items-center gap-2">
              <Store className="w-4 h-4" />
              Kelola UMKM
            </TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Statistik Website</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <AnimatedCounter end={newsData.length} label="Total Berita" />
                    <AnimatedCounter end={tourismData.length} label="Total Wisata" />
                    <AnimatedCounter end={umkmData.length} label="Total UMKM" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Selamat Datang, Admin!</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Gunakan panel ini untuk mengelola konten website Desa Ciawijapura. Anda dapat menambah, mengedit,
                    atau menghapus berita, destinasi wisata, dan data UMKM. Semua perubahan akan langsung terlihat di
                    halaman utama website.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* News Management */}
          <TabsContent value="news">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-primary">Kelola Berita</h2>
                <Button onClick={() => setShowNewsForm(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Berita
                </Button>
              </div>

              {/* Add/Edit News Form */}
              {(showNewsForm || editingNews) && (
                <Card>
                  <CardHeader>
                    <CardTitle>{editingNews ? "Edit Berita" : "Tambah Berita Baru"}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        const formData = new FormData(e.currentTarget)
                        editingNews ? handleEditNews(formData) : handleAddNews(formData)
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <Label htmlFor="title">Judul Berita</Label>
                        <Input id="title" name="title" defaultValue={editingNews?.title || ""} required />
                      </div>
                      <div>
                        <Label htmlFor="content">Isi Berita</Label>
                        <Textarea
                          id="content"
                          name="content"
                          defaultValue={editingNews?.content || ""}
                          rows={4}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="image">Gambar Berita</Label>
                        <div className="space-y-2">
                          <input
                            ref={newsImageInputRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                handleImageUpload(file, setNewsImagePreview)
                              }
                            }}
                            className="hidden"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => newsImageInputRef.current?.click()}
                            className="w-full"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Pilih Gambar
                          </Button>
                          {(newsImagePreview || editingNews?.image) && (
                            <div className="mt-2">
                              <img
                                src={newsImagePreview || editingNews?.image}
                                alt="Preview"
                                className="w-32 h-24 object-cover rounded-lg border"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button type="submit">
                          <Save className="w-4 h-4 mr-2" />
                          {editingNews ? "Update" : "Simpan"}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setShowNewsForm(false)
                            setEditingNews(null)
                            setNewsImagePreview("")
                          }}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Batal
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}

              {/* News List */}
              <div className="grid gap-4">
                {newsData.map((news) => (
                  <Card key={news.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-primary mb-2">{news.title}</h3>
                          <p className="text-muted-foreground mb-4">{news.content.substring(0, 150)}...</p>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button size="sm" variant="outline" onClick={() => setEditingNews(news)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteNews(news.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Tourism Management */}
          <TabsContent value="tourism">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-primary">Kelola Destinasi Wisata</h2>
                <Button onClick={() => setShowTourismForm(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Wisata
                </Button>
              </div>

              {/* Add/Edit Tourism Form */}
{(showTourismForm || editingTourism) && (
  <Card>
    <CardHeader>
      <CardTitle>{editingTourism ? "Edit Destinasi Wisata" : "Tambah Destinasi Wisata Baru"}</CardTitle>
    </CardHeader>
    <CardContent>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const formData = new FormData(e.currentTarget)
          editingTourism ? handleEditTourism(formData) : handleAddTourism(formData)
        }}
        className="space-y-4"
      >
        {/* Nama */}
        <div>
          <Label htmlFor="name">Nama Destinasi</Label>
          <Input id="name" name="name" defaultValue={editingTourism?.name || ""} required />
        </div>

        {/* Deskripsi */}
        <div>
          <Label htmlFor="description">Deskripsi</Label>
          <Textarea
            id="description"
            name="description"
            defaultValue={editingTourism?.description || ""}
            rows={3}
            required
          />
        </div>

        {/* Gambar */}
        <div>
          <Label htmlFor="image">Gambar Destinasi</Label>
          <div className="space-y-2">
            <input
              ref={tourismImageInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) {
                  handleImageUpload(file, setTourismImagePreview)
                }
              }}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => tourismImageInputRef.current?.click()}
              className="w-full"
            >
              <Upload className="w-4 h-4 mr-2" />
              Pilih Gambar
            </Button>
            {(tourismImagePreview || editingTourism?.image) && (
              <div className="mt-2">
                <img
                  src={tourismImagePreview || editingTourism?.image}
                  alt="Preview"
                  className="w-32 h-24 object-cover rounded-lg border"
                />
              </div>
            )}
          </div>
        </div>

        {/* Google Maps URL */}
        <div>
          <Label htmlFor="mapUrl">Google Maps Embed URL</Label>
          <Input
            id="mapUrl"
            name="mapUrl"
            placeholder="Tempel link embed Google Maps di sini"
            defaultValue={editingTourism?.mapUrl || ""}
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            Gunakan link <span className="font-semibold">embed</span> dari Google Maps (bukan link biasa).
          </p>
        </div>

        {/* Tombol */}
        <div className="flex gap-2">
          <Button type="submit">
            <Save className="w-4 h-4 mr-2" />
            {editingTourism ? "Update" : "Simpan"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setShowTourismForm(false)
              setEditingTourism(null)
              setTourismImagePreview("")
            }}
          >
            <X className="w-4 h-4 mr-2" />
            Batal
          </Button>
        </div>
      </form>
    </CardContent>
  </Card>
)}
              {/* Tourism List */}
              <div className="grid gap-4">
  {tourismData.map((tourism) => (
    <Card key={tourism.id}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex-1 space-y-2">
            <h3 className="text-lg font-semibold text-primary">{tourism.name}</h3>
            <p className="text-muted-foreground">{tourism.description}</p>

            {/* Gambar (jika ada) */}
            {tourism.image && (
              <img
                src={tourism.image}
                alt={tourism.name}
                className="w-full h-40 object-cover rounded-lg border"
              />
            )}

            {/* Google Maps Embed */}
            {tourism.mapUrl && (
              <div className="mt-3">
                <iframe
                  src={tourism.mapUrl}
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                ></iframe>
              </div>
            )}
          </div>

          <div className="flex gap-2 ml-4">
            <Button size="sm" variant="outline" onClick={() => setEditingTourism(tourism)}>
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleDeleteTourism(tourism.id)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* UMKM Management */}
          <TabsContent value="umkm">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-primary">Kelola UMKM</h2>
                <Button onClick={() => setShowUmkmForm(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah UMKM
                </Button>
              </div>

              {/* Add/Edit UMKM Form */}
              {(showUmkmForm || editingUmkm) && (
                <Card>
                  <CardHeader>
                    <CardTitle>{editingUmkm ? "Edit UMKM" : "Tambah UMKM Baru"}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        const formData = new FormData(e.currentTarget)
                        editingUmkm ? handleEditUmkm(formData) : handleAddUmkm(formData)
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <Label htmlFor="name">Nama UMKM</Label>
                        <Input id="name" name="name" defaultValue={editingUmkm?.name || ""} required />
                      </div>
                      <div>
                        <Label htmlFor="description">Deskripsi</Label>
                        <Textarea
                          id="description"
                          name="description"
                          defaultValue={editingUmkm?.description || ""}
                          rows={3}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact">Kontak</Label>
                        <Input
                          id="contact"
                          name="contact"
                          defaultValue={editingUmkm?.contact || ""}
                          placeholder="0812-3456-7890"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="facebook">Facebook (opsional)</Label>
                        <Input
                          id="facebook"
                          name="facebook"
                          defaultValue={editingUmkm?.facebook || ""}
                          placeholder="https://facebook.com/username atau @username"
                        />
                      </div>
                      <div>
                        <Label htmlFor="instagram">Instagram (opsional)</Label>
                        <Input
                          id="instagram"
                          name="instagram"
                          defaultValue={editingUmkm?.instagram || ""}
                          placeholder="https://instagram.com/username atau @username"
                        />
                      </div>
                      <div>
                        <Label htmlFor="tiktok">TikTok (opsional)</Label>
                        <Input
                          id="tiktok"
                          name="tiktok"
                          defaultValue={editingUmkm?.tiktok || ""}
                          placeholder="https://tiktok.com/@username atau @username"
                        />
                      </div>
                      <div>
                        <Label htmlFor="image">Gambar UMKM</Label>
                        <div className="space-y-2">
                          <input
                            ref={umkmImageInputRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                handleImageUpload(file, setUmkmImagePreview)
                              }
                            }}
                            className="hidden"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => umkmImageInputRef.current?.click()}
                            className="w-full"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Pilih Gambar
                          </Button>
                          {(umkmImagePreview || editingUmkm?.image) && (
                            <div className="mt-2">
                              <img
                                src={umkmImagePreview || editingUmkm?.image}
                                alt="Preview"
                                className="w-32 h-24 object-cover rounded-lg border"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button type="submit">
                          <Save className="w-4 h-4 mr-2" />
                          {editingUmkm ? "Update" : "Simpan"}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setShowUmkmForm(false)
                            setEditingUmkm(null)
                            setUmkmImagePreview("")
                          }}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Batal
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}

              {/* UMKM List */}
              <div className="grid gap-4">
                {umkmData.map((umkm) => (
                  <Card key={umkm.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-primary mb-2">{umkm.name}</h3>
                          <p className="text-muted-foreground mb-2">{umkm.description}</p>
                          <p className="text-sm text-primary">Kontak: {umkm.contact}</p>
                          {(umkm.facebook || umkm.instagram || umkm.tiktok) && (
                            <div className="mt-2 space-y-1">
                              {umkm.facebook && (
                                <p className="text-sm text-muted-foreground">Facebook: {umkm.facebook}</p>
                              )}
                              {umkm.instagram && (
                                <p className="text-sm text-muted-foreground">Instagram: {umkm.instagram}</p>
                              )}
                              {umkm.tiktok && <p className="text-sm text-muted-foreground">TikTok: {umkm.tiktok}</p>}
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button size="sm" variant="outline" onClick={() => setEditingUmkm(umkm)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteUmkm(umkm.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
