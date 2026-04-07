import { formatDistanceToNow } from "date-fns"
import type { Car, CarImage } from "@prisma/client"
import { prisma } from "@/lib/prisma"
import { LOCATION_FULL, SITE_NAME } from "@/lib/site"

const PLACEHOLDER_IMG = "/placeholder.svg"

export type CarListItem = {
  id: number
  name: string
  year: number
  price: number
  image: string
  mileage: number
  fuel: string
  transmission: string
  make: string
  condition: string
  location: string
  featured: boolean
}

export type CarDetailPayload = {
  id: number
  name: string
  year: number
  price: number
  images: string[]
  mileage: number
  fuel: string
  transmission: string
  make: string
  model: string | null
  condition: string
  location: string
  featured: boolean
  negotiable: boolean
  description: string
  specifications: Record<string, string>
  features: string[]
  serviceHistory: { date: string; service: string; mileage: number }[]
  views: number
  listedLabel: string
  seller: {
    name: string
    phone: string
    whatsapp: string
    location: string
    rating: number
    reviews: number
  }
}

export type RelatedCarItem = {
  id: number
  name: string
  price: number
  image: string
  year: number
  mileage: number
}

export type HomeFeaturedCar = {
  id: string
  name: string
  price: string
  images: string[]
  year: string
  mileage: string
  fuel: string
  transmission: string
  location?: string
  condition?: string
  description?: string
  featured?: boolean
  verified?: boolean
  negotiable?: boolean
  views?: number
  postedTime?: string
}

function parseSpecifications(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object") return {}
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    out[k] = String(v ?? "")
  }
  return out
}

function parseFeatures(raw: unknown): string[] {
  if (!Array.isArray(raw)) return []
  return raw.map((x) => String(x))
}

function parseServiceHistory(raw: unknown): { date: string; service: string; mileage: number }[] {
  if (!Array.isArray(raw)) return []
  return raw.map((item) => {
    const o = item as { date?: string; service?: string; mileage?: number }
    return {
      date: String(o.date ?? ""),
      service: String(o.service ?? ""),
      mileage: Number(o.mileage ?? 0),
    }
  })
}

function toListItem(car: Car & { images: CarImage[] }): CarListItem {
  return {
    id: car.id,
    name: car.name,
    year: car.year,
    price: car.priceKsh,
    image: car.images[0]?.url ?? PLACEHOLDER_IMG,
    mileage: car.mileageKm,
    fuel: car.fuel,
    transmission: car.transmission,
    make: car.make,
    condition: car.condition,
    location: car.location,
    featured: car.featured,
  }
}

export async function listCarsForListing(): Promise<CarListItem[]> {
  const rows = await prisma.car.findMany({
    orderBy: { id: "asc" },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  })
  return rows.map(toListItem)
}

export async function getFeaturedCarsForHome(limit = 6): Promise<HomeFeaturedCar[]> {
  const rows = await prisma.car.findMany({
    where: { featured: true },
    take: limit,
    orderBy: [{ postedAt: "desc" }, { id: "desc" }],
    include: { images: { orderBy: { sortOrder: "asc" } } },
  })

  return rows.map((car) => ({
    id: String(car.id),
    name: car.name,
    price: `KSh ${car.priceKsh.toLocaleString()}`,
    images: car.images.length ? car.images.map((i) => i.url) : [PLACEHOLDER_IMG],
    year: String(car.year),
    mileage: `${car.mileageKm.toLocaleString()} km`,
    fuel: car.fuel,
    transmission: car.transmission,
    location: car.location,
    condition: car.condition,
    description: car.description,
    featured: car.featured,
    verified: car.verified,
    negotiable: car.negotiable,
    views: car.views,
    postedTime: car.postedAt
      ? formatDistanceToNow(car.postedAt, { addSuffix: true })
      : undefined,
  }))
}

export async function getCarById(id: number): Promise<CarDetailPayload | null> {
  const car = await prisma.car.findUnique({
    where: { id },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  })
  if (!car) return null

  const images = car.images.length ? car.images.map((i) => i.url) : [PLACEHOLDER_IMG]

  const listedLabel = car.postedAt
    ? formatDistanceToNow(car.postedAt, { addSuffix: true })
    : "Recently"

  return {
    id: car.id,
    name: car.name,
    year: car.year,
    price: car.priceKsh,
    images,
    mileage: car.mileageKm,
    fuel: car.fuel,
    transmission: car.transmission,
    make: car.make,
    model: car.model,
    condition: car.condition,
    location: car.location,
    featured: car.featured,
    negotiable: car.negotiable,
    description: car.description,
    specifications: parseSpecifications(car.specifications),
    features: parseFeatures(car.features),
    serviceHistory: parseServiceHistory(car.serviceHistory),
    views: car.views,
    listedLabel,
    seller: {
      name: SITE_NAME,
      phone: "+254 739 086 042",
      whatsapp: "+254739086042",
      location: LOCATION_FULL,
      rating: 4.8,
      reviews: 127,
    },
  }
}

export async function getRelatedCars(excludeId: number, take = 3): Promise<RelatedCarItem[]> {
  const rows = await prisma.car.findMany({
    where: { id: { not: excludeId } },
    take,
    orderBy: { id: "asc" },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
  })
  return rows.map((c) => ({
    id: c.id,
    name: c.name,
    price: c.priceKsh,
    image: c.images[0]?.url ?? PLACEHOLDER_IMG,
    year: c.year,
    mileage: c.mileageKm,
  }))
}
