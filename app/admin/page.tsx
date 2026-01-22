"use client"

import { Car, DollarSign, Eye, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCarsStore } from "@/lib/cars-store"
import { formatPrice } from "@/lib/mock-data"

export default function AdminDashboard() {
  const cars = useCarsStore((state) => state.cars)
  
  const totalCars = cars.length
  const availableCars = cars.filter(c => c.status === "available").length
  const reservedCars = cars.filter(c => c.status === "reserved").length
  const totalValue = cars.reduce((acc, car) => acc + car.price, 0)

  const stats = [
    {
      title: "Toplam Araç",
      value: totalCars,
      icon: Car,
      description: "Stokta bulunan araçlar",
    },
    {
      title: "Satışta",
      value: availableCars,
      icon: Eye,
      description: "Müsait araçlar",
    },
    {
      title: "Rezerve",
      value: reservedCars,
      icon: TrendingUp,
      description: "Rezerve edilmiş",
    },
    {
      title: "Toplam Değer",
      value: formatPrice(totalValue),
      icon: DollarSign,
      description: "Stok değeri",
      isPrice: true,
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Galeri yönetim paneline hoş geldiniz.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="w-5 h-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className={`font-bold text-foreground ${stat.isPrice ? "text-xl" : "text-3xl"}`}>
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Cars */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Son Eklenen Araçlar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {cars.slice(0, 5).map((car) => (
              <div key={car.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-12 rounded-md bg-secondary overflow-hidden">
                    <img 
                      src={car.mainImage || "/placeholder.svg"} 
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{car.brand} {car.model}</p>
                    <p className="text-sm text-muted-foreground">{car.year}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{formatPrice(car.price)}</p>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    car.status === "available" ? "bg-green-500/20 text-green-500" :
                    car.status === "reserved" ? "bg-yellow-500/20 text-yellow-500" :
                    "bg-red-500/20 text-red-500"
                  }`}>
                    {car.status === "available" ? "Stokta" : car.status === "reserved" ? "Rezerve" : "Satıldı"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
