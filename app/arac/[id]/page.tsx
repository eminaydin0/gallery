"use client"

import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { 
  ArrowLeft, 
  Calendar, 
  Gauge, 
  Fuel, 
  Palette, 
  Car,
  Phone,
  MessageCircle,
  Share2,
  Heart,
  Check,
  X,
  AlertTriangle,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useCarsStore } from "@/lib/cars-store"
import { formatPrice, formatKm } from "@/lib/mock-data"

export default function CarDetailPage() {
  const params = useParams()
  const router = useRouter()
  const car = useCarsStore((state) => state.getCarById(params.id as string))
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Araç bulunamadı</h1>
          <Button onClick={() => router.push("/")} variant="outline" className="bg-transparent">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    )
  }

  const statusLabels = {
    available: "Stokta",
    sold: "Satıldı",
    reserved: "Rezerve",
  }

  const statusColors = {
    available: "bg-green-600 text-white",
    sold: "bg-red-600 text-white",
    reserved: "bg-yellow-600 text-white",
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Geri Dön</span>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <Share2 className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500">
                <Heart className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-card">
              <Image
                src={car.images[currentImageIndex]?.url || car.mainImage}
                alt={car.images[currentImageIndex]?.alt || `${car.brand} ${car.model}`}
                fill
                className="object-cover"
                priority
              />
              <Badge className={`absolute top-4 left-4 ${statusColors[car.status]}`}>
                {statusLabels[car.status]}
              </Badge>
              
              {/* Navigation Arrows */}
              {car.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background text-foreground p-2 rounded-full transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background text-foreground p-2 rounded-full transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {car.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative aspect-[4/3] rounded-md overflow-hidden border-2 transition-colors ${
                    currentImageIndex === index ? "border-primary" : "border-transparent hover:border-primary/50"
                  }`}
                >
                  <Image
                    src={img.url || "/placeholder.svg"}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Car Details */}
          <div className="space-y-6">
            {/* Title & Price */}
            <div>
              <p className="text-primary font-medium text-sm tracking-widest uppercase mb-1">
                {car.brand}
              </p>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
                {car.model}
              </h1>
              <p className="font-serif text-3xl md:text-4xl font-bold text-primary">
                {formatPrice(car.price)}
              </p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-card rounded-lg p-4 text-center">
                <Calendar className="w-5 h-5 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Model Yılı</p>
                <p className="font-semibold text-foreground">{car.year}</p>
              </div>
              <div className="bg-card rounded-lg p-4 text-center">
                <Gauge className="w-5 h-5 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Kilometre</p>
                <p className="font-semibold text-foreground">{formatKm(car.km)}</p>
              </div>
              <div className="bg-card rounded-lg p-4 text-center">
                <Fuel className="w-5 h-5 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Yakıt</p>
                <p className="font-semibold text-foreground">{car.fuel}</p>
              </div>
              <div className="bg-card rounded-lg p-4 text-center">
                <Palette className="w-5 h-5 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Renk</p>
                <p className="font-semibold text-foreground text-sm">{car.color}</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              <Button size="lg" className="flex-1 gap-2">
                <Phone className="w-5 h-5" />
                Hemen Ara
              </Button>
              <Button size="lg" variant="outline" className="flex-1 gap-2 bg-transparent">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </Button>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="font-serif text-xl font-bold text-foreground mb-3">Açıklama</h2>
              <p className="text-muted-foreground leading-relaxed">{car.description}</p>
            </div>

            <Separator />

            {/* Specifications */}
            <div>
              <h2 className="font-serif text-xl font-bold text-foreground mb-4">Teknik Özellikler</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Motor</span>
                  <span className="font-medium text-foreground">{car.specs.engine}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Güç</span>
                  <span className="font-medium text-foreground">{car.specs.power}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Tork</span>
                  <span className="font-medium text-foreground">{car.specs.torque}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Şanzıman</span>
                  <span className="font-medium text-foreground text-sm">{car.specs.transmission}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Çekiş</span>
                  <span className="font-medium text-foreground">{car.specs.drivetrain}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Max Hız</span>
                  <span className="font-medium text-foreground">{car.specs.topSpeed}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Hızlanma</span>
                  <span className="font-medium text-foreground">{car.specs.acceleration}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Tüketim</span>
                  <span className="font-medium text-foreground">{car.specs.fuelConsumption}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {/* Features */}
          <div className="bg-card rounded-lg p-6">
            <h2 className="font-serif text-xl font-bold text-foreground mb-4">Donanım ve Özellikler</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {car.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500 shrink-0" />
                  <span className="text-muted-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* History Report */}
          <div className="bg-card rounded-lg p-6">
            <h2 className="font-serif text-xl font-bold text-foreground mb-4">Araç Geçmişi</h2>
            <div className="space-y-4">
              {/* Accident */}
              <div className="flex items-start gap-3">
                {car.history.hasAccident ? (
                  <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" />
                ) : (
                  <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                )}
                <div>
                  <p className="font-medium text-foreground">
                    {car.history.hasAccident ? "Kaza Kaydı Var" : "Kaza Kaydı Yok"}
                  </p>
                  {car.history.accidentDetails && (
                    <p className="text-sm text-muted-foreground mt-1">{car.history.accidentDetails}</p>
                  )}
                </div>
              </div>

              {/* Paint */}
              <div className="flex items-start gap-3">
                {car.history.hasPaint ? (
                  <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" />
                ) : (
                  <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                )}
                <div>
                  <p className="font-medium text-foreground">
                    {car.history.hasPaint ? "Boyalı Parça Var" : "Boyasız"}
                  </p>
                  {car.history.paintDetails && (
                    <p className="text-sm text-muted-foreground mt-1">{car.history.paintDetails}</p>
                  )}
                </div>
              </div>

              {/* Defect */}
              <div className="flex items-start gap-3">
                {car.history.hasDefect ? (
                  <X className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                ) : (
                  <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                )}
                <div>
                  <p className="font-medium text-foreground">
                    {car.history.hasDefect ? "Arıza Kaydı Var" : "Arıza Kaydı Yok"}
                  </p>
                  {car.history.defectDetails && (
                    <p className="text-sm text-muted-foreground mt-1">{car.history.defectDetails}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
