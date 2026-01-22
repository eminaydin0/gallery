"use client"

import React from "react"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Plus, X } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useCarsStore } from "@/lib/cars-store"

const fuelTypes = ["Benzin", "Dizel", "Elektrik", "Hibrit", "LPG"]
const bodyTypes = ["Sedan", "Coupe", "SUV", "Hatchback", "Sportback", "Cabrio", "Station Wagon"]

export default function EditCarPage() {
  const params = useParams()
  const router = useRouter()
  const { getCarById, updateCar } = useCarsStore()
  const car = getCarById(params.id as string)

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    km: 0,
    fuel: "Benzin",
    price: 0,
    color: "",
    bodyType: "Sedan",
    status: "available" as "available" | "sold" | "reserved",
    description: "",
    features: [] as string[],
    newFeature: "",
    engine: "",
    power: "",
    torque: "",
    transmission: "",
    drivetrain: "",
    topSpeed: "",
    acceleration: "",
    fuelConsumption: "",
    hasAccident: false,
    accidentDetails: "",
    hasPaint: false,
    paintDetails: "",
    hasDefect: false,
    defectDetails: "",
  })

  useEffect(() => {
    if (car) {
      setFormData({
        brand: car.brand,
        model: car.model,
        year: car.year,
        km: car.km,
        fuel: car.fuel,
        price: car.price,
        color: car.color,
        bodyType: car.bodyType,
        status: car.status,
        description: car.description,
        features: car.features,
        newFeature: "",
        engine: car.specs.engine,
        power: car.specs.power,
        torque: car.specs.torque,
        transmission: car.specs.transmission,
        drivetrain: car.specs.drivetrain,
        topSpeed: car.specs.topSpeed,
        acceleration: car.specs.acceleration,
        fuelConsumption: car.specs.fuelConsumption,
        hasAccident: car.history.hasAccident,
        accidentDetails: car.history.accidentDetails || "",
        hasPaint: car.history.hasPaint,
        paintDetails: car.history.paintDetails || "",
        hasDefect: car.history.hasDefect,
        defectDetails: car.history.defectDetails || "",
      })
    }
  }, [car])

  if (!car) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Araç bulunamadı</p>
        <Link href="/admin/araclar">
          <Button variant="outline" className="mt-4 bg-transparent">
            Geri Dön
          </Button>
        </Link>
      </div>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    updateCar(car.id, {
      brand: formData.brand,
      model: formData.model,
      year: formData.year,
      km: formData.km,
      fuel: formData.fuel,
      price: formData.price,
      color: formData.color,
      bodyType: formData.bodyType,
      status: formData.status,
      description: formData.description,
      features: formData.features,
      history: {
        hasAccident: formData.hasAccident,
        accidentDetails: formData.accidentDetails || undefined,
        hasPaint: formData.hasPaint,
        paintDetails: formData.paintDetails || undefined,
        hasDefect: formData.hasDefect,
        defectDetails: formData.defectDetails || undefined,
      },
      specs: {
        engine: formData.engine,
        power: formData.power,
        torque: formData.torque,
        transmission: formData.transmission,
        drivetrain: formData.drivetrain,
        topSpeed: formData.topSpeed,
        acceleration: formData.acceleration,
        fuelConsumption: formData.fuelConsumption,
      },
    })

    router.push("/admin/araclar")
  }

  const addFeature = () => {
    if (formData.newFeature.trim()) {
      setFormData({
        ...formData,
        features: [...formData.features, formData.newFeature.trim()],
        newFeature: "",
      })
    }
  }

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/araclar">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">Araç Düzenle</h1>
          <p className="text-muted-foreground mt-1">{car.brand} {car.model}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Temel Bilgiler</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brand">Marka</Label>
                <Input
                  id="brand"
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  required
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  required
                  className="bg-background border-border"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="year">Model Yılı</Label>
                <Input
                  id="year"
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                  required
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="km">Kilometre</Label>
                <Input
                  id="km"
                  type="number"
                  value={formData.km}
                  onChange={(e) => setFormData({ ...formData, km: parseInt(e.target.value) })}
                  required
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Fiyat (TL)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                  required
                  className="bg-background border-border"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Yakıt Tipi</Label>
                <Select
                  value={formData.fuel}
                  onValueChange={(value) => setFormData({ ...formData, fuel: value })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {fuelTypes.map((fuel) => (
                      <SelectItem key={fuel} value={fuel}>{fuel}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Kasa Tipi</Label>
                <Select
                  value={formData.bodyType}
                  onValueChange={(value) => setFormData({ ...formData, bodyType: value })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {bodyTypes.map((body) => (
                      <SelectItem key={body} value={body}>{body}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Renk</Label>
                <Input
                  id="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  required
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label>Durum</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value as "available" | "sold" | "reserved" })}
                >
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Stokta</SelectItem>
                    <SelectItem value="reserved">Rezerve</SelectItem>
                    <SelectItem value="sold">Satıldı</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Açıklama</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="bg-background border-border"
              />
            </div>
          </CardContent>
        </Card>

        {/* Specifications */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Teknik Özellikler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="engine">Motor</Label>
                <Input
                  id="engine"
                  value={formData.engine}
                  onChange={(e) => setFormData({ ...formData, engine: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="power">Güç</Label>
                <Input
                  id="power"
                  value={formData.power}
                  onChange={(e) => setFormData({ ...formData, power: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="torque">Tork</Label>
                <Input
                  id="torque"
                  value={formData.torque}
                  onChange={(e) => setFormData({ ...formData, torque: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="transmission">Şanzıman</Label>
                <Input
                  id="transmission"
                  value={formData.transmission}
                  onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="drivetrain">Çekiş</Label>
                <Input
                  id="drivetrain"
                  value={formData.drivetrain}
                  onChange={(e) => setFormData({ ...formData, drivetrain: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="topSpeed">Max Hız</Label>
                <Input
                  id="topSpeed"
                  value={formData.topSpeed}
                  onChange={(e) => setFormData({ ...formData, topSpeed: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="acceleration">Hızlanma</Label>
                <Input
                  id="acceleration"
                  value={formData.acceleration}
                  onChange={(e) => setFormData({ ...formData, acceleration: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fuelConsumption">Tüketim</Label>
                <Input
                  id="fuelConsumption"
                  value={formData.fuelConsumption}
                  onChange={(e) => setFormData({ ...formData, fuelConsumption: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Donanım ve Özellikler</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={formData.newFeature}
                onChange={(e) => setFormData({ ...formData, newFeature: e.target.value })}
                placeholder="Özellik ekle"
                className="bg-background border-border"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    addFeature()
                  }
                }}
              />
              <Button type="button" onClick={addFeature} variant="outline" className="bg-transparent">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.features.map((feature, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-foreground rounded-full text-sm"
                >
                  {feature}
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* History */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Araç Geçmişi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasAccident"
                  checked={formData.hasAccident}
                  onCheckedChange={(checked) => setFormData({ ...formData, hasAccident: checked as boolean })}
                />
                <Label htmlFor="hasAccident" className="cursor-pointer">Kaza kaydı var</Label>
              </div>
              {formData.hasAccident && (
                <Input
                  value={formData.accidentDetails}
                  onChange={(e) => setFormData({ ...formData, accidentDetails: e.target.value })}
                  placeholder="Kaza detaylarını yazın..."
                  className="bg-background border-border"
                />
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasPaint"
                  checked={formData.hasPaint}
                  onCheckedChange={(checked) => setFormData({ ...formData, hasPaint: checked as boolean })}
                />
                <Label htmlFor="hasPaint" className="cursor-pointer">Boyalı parça var</Label>
              </div>
              {formData.hasPaint && (
                <Input
                  value={formData.paintDetails}
                  onChange={(e) => setFormData({ ...formData, paintDetails: e.target.value })}
                  placeholder="Boyalı parçaları belirtin..."
                  className="bg-background border-border"
                />
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasDefect"
                  checked={formData.hasDefect}
                  onCheckedChange={(checked) => setFormData({ ...formData, hasDefect: checked as boolean })}
                />
                <Label htmlFor="hasDefect" className="cursor-pointer">Arıza kaydı var</Label>
              </div>
              {formData.hasDefect && (
                <Input
                  value={formData.defectDetails}
                  onChange={(e) => setFormData({ ...formData, defectDetails: e.target.value })}
                  placeholder="Arıza detaylarını yazın..."
                  className="bg-background border-border"
                />
              )}
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Link href="/admin/araclar">
            <Button type="button" variant="outline" className="bg-transparent">
              İptal
            </Button>
          </Link>
          <Button type="submit">
            Değişiklikleri Kaydet
          </Button>
        </div>
      </form>
    </div>
  )
}
