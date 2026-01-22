"use client"

import { create } from "zustand"
import type { Car } from "./types"
import { mockCars } from "./mock-data"

interface CarsState {
  cars: Car[]
  addCar: (car: Car) => void
  updateCar: (id: string, car: Partial<Car>) => void
  deleteCar: (id: string) => void
  getCarById: (id: string) => Car | undefined
}

export const useCarsStore = create<CarsState>((set, get) => ({
  cars: mockCars,
  addCar: (car) => set((state) => ({ cars: [...state.cars, car] })),
  updateCar: (id, updatedCar) =>
    set((state) => ({
      cars: state.cars.map((car) =>
        car.id === id ? { ...car, ...updatedCar } : car
      ),
    })),
  deleteCar: (id) =>
    set((state) => ({
      cars: state.cars.filter((car) => car.id !== id),
    })),
  getCarById: (id) => get().cars.find((car) => car.id === id),
}))
