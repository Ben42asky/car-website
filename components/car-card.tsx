"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, MapPin, MessageCircle, Phone, Heart, Shield, Eye } from "lucide-react"
import Link from "next/link"

interface CarCardProps {
  car: {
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
}

export function CarCard({ car }: CarCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(false)

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length)
  }

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length)
  }

  const goToImage = (index: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentImageIndex(index)
  }

  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden border-0 shadow-sm hover:shadow-xl">
      <div className="relative overflow-hidden">
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <img
            src={
              car.images[currentImageIndex] ||
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png" ||
              "/placeholder.svg"
            }
            alt={`${car.name} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Enhanced Navigation Buttons */}
          {car.images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white opacity-0 group-hover:opacity-100 transition-all duration-200 h-8 w-8 rounded-full"
                onClick={prevImage}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white opacity-0 group-hover:opacity-100 transition-all duration-200 h-8 w-8 rounded-full"
                onClick={nextImage}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </>
          )}

          {/* Verified Badge */}
          {car.verified && (
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1 text-xs font-medium text-blue-600">
              <Shield className="w-3 h-3" />
              <span>Verified ID</span>
            </div>
          )}

          {/* Image Counter */}
          {car.images.length > 1 && (
            <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
              {currentImageIndex + 1}/{car.images.length}
            </div>
          )}

          {/* Like Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 left-3 bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 transition-all duration-200 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100"
            onClick={toggleLike}
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
          </Button>

          {/* Featured Badge */}
          {car.featured && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              ⭐ Featured
            </div>
          )}
        </div>
      </div>

      <CardContent className="p-4">
        <div className="mb-3">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-base text-gray-900 group-hover:text-primary transition-colors line-clamp-2 flex-1 mr-2">
              {car.name}
            </h3>
            <div className="text-right">
              <div className="font-bold text-lg text-green-600">{car.price}</div>
              {car.negotiable && <div className="text-xs text-gray-500">Negotiable</div>}
            </div>
          </div>

          {/* Location and Time */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <div className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              <span>{car.location || "Mombasa, Mombasa CBD"}</span>
            </div>
            {car.postedTime && <span>{car.postedTime}</span>}
          </div>

          {/* Description */}
          {car.description && <p className="text-sm text-gray-600 line-clamp-2 mb-3">{car.description}</p>}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {car.condition && (
            <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-700 hover:bg-gray-200">
              {car.condition}
            </Badge>
          )}
          <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-700 hover:bg-gray-200">
            {car.transmission}
          </Badge>
          {car.fuel && (
            <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-700 hover:bg-gray-200">
              {car.fuel}
            </Badge>
          )}
        </div>

        <div className="flex space-x-2">
          <Button className="flex-1 bg-primary hover:bg-primary/90 text-white text-sm h-9" asChild>
            <Link href={`/cars/${car.id}`}>View Details</Link>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="hover:bg-green-50 hover:border-green-500 hover:text-green-600 transition-all duration-200 h-9 w-9 bg-transparent"
            onClick={(e) => {
              e.stopPropagation()
              const message = `Hi, I'm interested in the ${car.name} priced at ${car.price}. Can you provide more details?`
              window.open(`https://wa.me/254700000000?text=${encodeURIComponent(message)}`, "_blank")
            }}
          >
            <MessageCircle className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="hover:bg-blue-50 hover:border-blue-500 hover:text-blue-600 transition-all duration-200 h-9 w-9 bg-transparent"
            onClick={(e) => {
              e.stopPropagation()
              window.open("tel:+254700000000", "_self")
            }}
          >
            <Phone className="w-4 h-4" />
          </Button>
        </div>

        {/* Views Counter */}
        {car.views && (
          <div className="flex items-center justify-center mt-2 text-xs text-gray-500">
            <Eye className="w-3 h-3 mr-1" />
            <span>{car.views} views</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
