"use client"

import { CarCard } from "@/components/car-card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useCarsStore } from "@/lib/cars-store"
import { formatPrice, formatKm } from "@/lib/mock-data"

export function CarGallery() {
  const cars = useCarsStore((state) => state.cars); // Declare the cars variable

  return (
    <section id="araclar" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 md:mb-14">
          <div>
            <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2">
              Koleksiyonumuz
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Öne Çıkan Araçlar
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md mt-4 md:mt-0 text-pretty">
            En seçkin markaların en prestijli modelleri, 
            titizlikle seçilmiş ve bakımı yapılmış araçlar.
          </p>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cars.filter(car => car.status !== "sold").slice(0, 6).map((car) => (
            <CarCard
              key={car.id}
              id={car.id}
              image={car.mainImage}
              brand={car.brand}
              model={car.model}
              year={car.year}
              km={formatKm(car.km)}
              fuel={car.fuel}
              price={formatPrice(car.price)}
              status={car.status}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10 md:mt-14">
          <Button size="lg" variant="outline" className="gap-2 bg-transparent">
            Tüm Araçları Gör
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
