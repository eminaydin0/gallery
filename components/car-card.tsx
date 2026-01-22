"use client"

import Image from "next/image"
import Link from "next/link"
import { Calendar, Gauge, Fuel, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface CarCardProps {
  id: string
  image: string
  brand: string
  model: string
  year: number
  km: string
  fuel: string
  price: string
  status: "available" | "sold" | "reserved"
}

export function CarCard({ id, image, brand, model, year, km, fuel, price, status }: CarCardProps) {
  const statusLabels = {
    available: "Stokta",
    sold: "Satıldı",
    reserved: "Rezerve",
  }
  
  const statusColors = {
    available: "bg-primary text-primary-foreground",
    sold: "bg-destructive text-destructive-foreground",
    reserved: "bg-muted-foreground text-foreground",
  }

  return (
    <Link href={`/arac/${id}`}>
      <Card className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt={`${brand} ${model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className={`absolute top-3 left-3 ${statusColors[status]} px-3 py-1 text-xs font-semibold rounded`}>
            {statusLabels[status]}
          </div>
        </div>
        <CardContent className="p-4 md:p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{brand}</p>
              <h3 className="font-serif text-lg md:text-xl font-bold text-foreground">{model}</h3>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{year}</span>
            </div>
            <div className="flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5" />
              <span>{km}</span>
            </div>
            <div className="flex items-center gap-1">
              <Fuel className="w-3.5 h-3.5" />
              <span>{fuel}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground">Fiyat</p>
              <p className="font-serif text-lg font-bold text-primary">{price}</p>
            </div>
            <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-primary">
              Detay
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
