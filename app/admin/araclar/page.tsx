"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Plus, Pencil, Trash2, Search, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useCarsStore } from "@/lib/cars-store"
import { formatPrice, formatKm } from "@/lib/mock-data"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

const Loading = () => null;

export default function AdminCarsPage() {
  const searchParams = useSearchParams();
  const { cars, deleteCar, updateCar } = useCarsStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredCars = cars.filter((car) => {
    const matchesSearch = 
      car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.model.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || car.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleStatusChange = (carId: string, newStatus: "available" | "sold" | "reserved") => {
    updateCar(carId, { status: newStatus })
  }

  const statusLabels = {
    available: "Stokta",
    sold: "Satıldı",
    reserved: "Rezerve",
  }

  const statusColors = {
    available: "bg-green-500/20 text-green-500",
    sold: "bg-red-500/20 text-red-500",
    reserved: "bg-yellow-500/20 text-yellow-500",
  }

  return (
    <Suspense fallback={<Loading />}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground">Araçlar</h1>
            <p className="text-muted-foreground mt-1">Tüm araçları yönetin</p>
          </div>
          <Link href="/admin/arac-ekle">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Yeni Araç Ekle
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Marka veya model ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background border-border"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px] bg-background border-border">
                  <SelectValue placeholder="Durum filtrele" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tümü</SelectItem>
                  <SelectItem value="available">Stokta</SelectItem>
                  <SelectItem value="reserved">Rezerve</SelectItem>
                  <SelectItem value="sold">Satıldı</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Cars Table */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              {filteredCars.length} araç listeleniyor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead className="text-muted-foreground">Araç</TableHead>
                    <TableHead className="text-muted-foreground">Yıl</TableHead>
                    <TableHead className="text-muted-foreground">KM</TableHead>
                    <TableHead className="text-muted-foreground">Fiyat</TableHead>
                    <TableHead className="text-muted-foreground">Durum</TableHead>
                    <TableHead className="text-muted-foreground text-right">İşlemler</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCars.map((car) => (
                    <TableRow key={car.id} className="border-border">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative w-16 h-12 rounded-md overflow-hidden bg-secondary">
                            <Image
                              src={car.mainImage || "/placeholder.svg"}
                              alt={`${car.brand} ${car.model}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{car.brand}</p>
                            <p className="text-sm text-muted-foreground">{car.model}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-foreground">{car.year}</TableCell>
                      <TableCell className="text-foreground">{formatKm(car.km)}</TableCell>
                      <TableCell className="font-semibold text-primary">
                        {formatPrice(car.price)}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={car.status}
                          onValueChange={(value) => handleStatusChange(car.id, value as "available" | "sold" | "reserved")}
                        >
                          <SelectTrigger className={`w-[120px] border-0 ${statusColors[car.status]}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="available">Stokta</SelectItem>
                            <SelectItem value="reserved">Rezerve</SelectItem>
                            <SelectItem value="sold">Satıldı</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/arac/${car.id}`}>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </Link>
                          <Link href={`/admin/arac-duzenle/${car.id}`}>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                              <Pencil className="w-4 h-4" />
                            </Button>
                          </Link>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-card border-border">
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-foreground">Aracı Sil</AlertDialogTitle>
                                <AlertDialogDescription>
                                  {car.brand} {car.model} aracını silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className="bg-transparent border-border">İptal</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => deleteCar(car.id)}
                                  className="bg-red-600 hover:bg-red-700 text-white"
                                >
                                  Sil
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredCars.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Araç bulunamadı</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Suspense>
  )
}
