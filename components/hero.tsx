import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-car.jpg"
          alt="Lüks araç"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center">
          <p className="text-primary font-medium text-sm md:text-base tracking-widest uppercase mb-4">
            Premium Araç Galerisi
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance">
            Lüks Araçların
            <br />
            <span className="text-primary">Yeni Adresi</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Hayalinizdeki araca kavuşmak için doğru adrestesiniz. 
            En seçkin markalar, en uygun fiyatlarla Ben Bri Galeri&apos;de.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gap-2 text-base">
              Araçları İncele
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-base bg-transparent">
              Bize Ulaşın
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-muted-foreground" />
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <p className="font-serif text-2xl md:text-3xl font-bold text-primary">150+</p>
              <p className="text-sm text-muted-foreground mt-1">Araç Stoğu</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl md:text-3xl font-bold text-primary">12+</p>
              <p className="text-sm text-muted-foreground mt-1">Yıllık Deneyim</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl md:text-3xl font-bold text-primary">5000+</p>
              <p className="text-sm text-muted-foreground mt-1">Mutlu Müşteri</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl md:text-3xl font-bold text-primary">%100</p>
              <p className="text-sm text-muted-foreground mt-1">Güven</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
