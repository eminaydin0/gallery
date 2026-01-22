export interface CarImage {
  url: string
  alt: string
}

export interface CarHistory {
  hasAccident: boolean
  accidentDetails?: string
  hasPaint: boolean
  paintDetails?: string
  hasDefect: boolean
  defectDetails?: string
}

export interface CarSpecs {
  engine: string
  power: string
  torque: string
  transmission: string
  drivetrain: string
  topSpeed: string
  acceleration: string
  fuelConsumption: string
}

export interface Car {
  id: string
  brand: string
  model: string
  year: number
  km: number
  fuel: string
  price: number
  purchasePrice: number
  color: string
  bodyType: string
  status: "available" | "sold" | "reserved"
  mainImage: string
  images: CarImage[]
  description: string
  features: string[]
  history: CarHistory
  specs: CarSpecs
  createdAt: string
  soldAt?: string
  soldPrice?: number
}
