"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  Heart,
  Share2,
  Phone,
  MessageCircle,
  Calendar,
  MapPin,
  Fuel,
  Users,
  Car,
  Shield,
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { LOCATION_FULL, SITE_NAME } from "@/lib/site"

// Sample car data - in a real app, this would come from an API
const carData = {
  id: 1,
  name: "Toyota Corolla",
  year: 2018,
  price: 850000,
  images: [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
  ],
  mileage: 45000,
  fuel: "Petrol",
  transmission: "Automatic",
  make: "Toyota",
  model: "Corolla",
  condition: "Excellent",
  location: "Migori",
  featured: true,
  description:
    "This well-maintained Toyota Corolla is in excellent condition with a full service history. Perfect for daily commuting with great fuel economy and reliability. The car has been garage-kept and shows minimal wear.",
  specifications: {
    engine: "1.8L 4-Cylinder",
    power: "140 HP",
    torque: "173 Nm",
    fuelTank: "50L",
    seatingCapacity: "5",
    doors: "4",
    drivetrain: "Front-Wheel Drive",
    color: "Silver Metallic",
    interiorColor: "Black Fabric",
  },
  features: [
    "Air Conditioning",
    "Power Steering",
    "Electric Windows",
    "Central Locking",
    "ABS Brakes",
    "Airbags (Driver & Passenger)",
    "Radio/CD Player",
    "USB Port",
    "Bluetooth Connectivity",
    "Reverse Camera",
    "Alloy Wheels",
    "Fog Lights",
  ],
  serviceHistory: [
    { date: "2024-01-15", service: "Full Service", mileage: 44500 },
    { date: "2023-07-20", service: "Oil Change", mileage: 42000 },
    { date: "2023-01-10", service: "Full Service", mileage: 39500 },
  ],
  seller: {
    name: SITE_NAME,
    phone: "+254 700 000 000",
    whatsapp: "+254 700 000 000",
    location: LOCATION_FULL,
    rating: 4.8,
    reviews: 127,
  },
}

// Related cars data
const relatedCars = [
  {
    id: 2,
    name: "Toyota Vitz 2017",
    price: 720000,
    image: "/placeholder.svg?height=200&width=300",
    year: 2017,
    mileage: 52000,
  },
  {
    id: 3,
    name: "Honda Fit 2019",
    price: 950000,
    image: "/placeholder.svg?height=200&width=300",
    year: 2019,
    mileage: 38000,
  },
  {
    id: 4,
    name: "Nissan Note 2018",
    price: 780000,
    image: "/placeholder.svg?height=200&width=300",
    year: 2018,
    mileage: 41000,
  },
]

export default function CarDetailPage() {
  const params = useParams()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })

  const formatPrice = (price: number) => {
    return `KSh ${price.toLocaleString()}`
  }

  const formatMileage = (mileage: number) => {
    return `${mileage.toLocaleString()} km`
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % carData.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + carData.images.length) % carData.images.length)
  }

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Inquiry submitted:", inquiryForm)
  }

  const handleWhatsAppClick = () => {
    const message = `Hi! I'm interested in the ${carData.year} ${carData.name} listed for ${formatPrice(carData.price)}. Can you provide more details?`
    const whatsappUrl = `https://wa.me/${carData.seller.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span>/</span>
            <Link href="/cars" className="hover:text-foreground">
              Cars
            </Link>
            <span>/</span>
            <span className="text-foreground">{carData.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link href="/cars" className="flex items-center text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Cars
          </Link>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Heart className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={carData.images[currentImageIndex] || "/placeholder.svg"}
                    alt={`${carData.name} - Image ${currentImageIndex + 1}`}
                    className="w-full h-96 object-cover rounded-t-lg"
                  />
                  {carData.featured && (
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured</Badge>
                  )}

                  {/* Navigation Arrows */}
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                    onClick={nextImage}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {carData.images.length}
                  </div>
                </div>

                {/* Thumbnail Gallery */}
                <div className="p-4">
                  <div className="flex space-x-2 overflow-x-auto">
                    {carData.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 ${
                          index === currentImageIndex ? "border-primary" : "border-transparent"
                        }`}
                      >
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Car Details */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl font-heading">{carData.name}</CardTitle>
                    <p className="text-muted-foreground">
                      {carData.year} • {carData.condition} • {carData.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-heading font-bold text-primary">{formatPrice(carData.price)}</div>
                    <p className="text-sm text-muted-foreground">Negotiable</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6 mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Year</p>
                      <p className="font-semibold">{carData.year}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Mileage</p>
                      <p className="font-semibold">{formatMileage(carData.mileage)}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Fuel className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Fuel</p>
                      <p className="font-semibold">{carData.fuel}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Transmission</p>
                      <p className="font-semibold">{carData.transmission}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-lg">Description</h3>
                  <p className="text-muted-foreground leading-relaxed">{carData.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Information Tabs */}
            <Card>
              <CardContent className="p-0">
                <Tabs defaultValue="specifications" className="w-full">
                  {/* Updated grid-cols-4 to grid-cols-3 and removed financing tab */}
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="specifications">Specifications</TabsTrigger>
                    <TabsTrigger value="features">Features</TabsTrigger>
                    <TabsTrigger value="history">Service History</TabsTrigger>
                  </TabsList>

                  <TabsContent value="specifications" className="p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {Object.entries(carData.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-2 border-b border-border">
                          <span className="text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                          <span className="font-semibold">{value}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="features" className="p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      {carData.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Check className="w-5 h-5 text-primary" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="history" className="p-6">
                    <div className="space-y-4">
                      {carData.serviceHistory.map((record, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <Shield className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold">{record.service}</p>
                              <p className="text-sm text-muted-foreground">{record.date}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">At {formatMileage(record.mileage)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Seller */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Car className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-heading font-bold">{carData.seller.name}</p>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-muted-foreground">
                        {carData.seller.rating} ({carData.seller.reviews} reviews)
                      </span>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{carData.seller.location}</span>
                </div>

                <div className="space-y-3">
                  <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleWhatsAppClick}>
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp Seller
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Phone className="w-4 h-4 mr-2" />
                    Call {carData.seller.phone}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Inquiry Form */}
            <Card>
              <CardHeader>
                <CardTitle>Send Inquiry</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="I'm interested in this car..."
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                      rows={4}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                    Send Inquiry
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Listed</span>
                  <span className="font-semibold">3 days ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Views</span>
                  <span className="font-semibold">127</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Inquiries</span>
                  <span className="font-semibold">8</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Cars */}
        <div className="mt-16">
          <h2 className="font-heading font-bold text-2xl mb-8">Similar Cars You Might Like</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedCars.map((car) => (
              <Card key={car.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div className="relative overflow-hidden">
                  <img
                    src={car.image || "/placeholder.svg"}
                    alt={car.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-heading font-bold">{car.name}</h3>
                    <span className="font-heading font-bold text-primary">{formatPrice(car.price)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{car.year}</span>
                    <span>{formatMileage(car.mileage)}</span>
                  </div>
                  <Button className="w-full mt-4 bg-primary hover:bg-primary/90" size="sm">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
