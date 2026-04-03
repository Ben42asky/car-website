"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const carImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    alt: "Red Suzuki Swift - Modern Compact Car",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    alt: "Premium Car Collection",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    alt: "Luxury Vehicle Selection",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    alt: "Quality Used Cars",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    alt: "Affordable Car Options",
  },
]

export function CarSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carImages.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carImages.length) % carImages.length)
  }

  return (
    <div className="relative w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
      {/* Images */}
      <div className="relative w-full h-full">
        {carImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
        onClick={prevSlide}
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
        onClick={nextSlide}
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {carImages.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-110" : "bg-white/50 hover:bg-white/75"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 bg-black/30 text-white px-3 py-1 rounded-full text-sm font-medium">
        {currentSlide + 1} / {carImages.length}
      </div>
    </div>
  )
}
