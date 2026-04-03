"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  Search,
  Grid3X3,
  List,
  Calendar,
  MapPin,
  Fuel,
  Users,
  MessageCircle,
  Heart,
  Phone,
  ArrowLeft,
  SlidersHorizontal,
} from "lucide-react"
import Link from "next/link"

// Sample car data - in a real app, this would come from an API
const cars = [
  {
    id: 1,
    name: "Toyota Corolla",
    year: 2018,
    price: 850000,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    mileage: 45000,
    fuel: "Petrol",
    transmission: "Automatic",
    make: "Toyota",
    condition: "Excellent",
    location: "Eldoret",
    featured: true,
  },
  {
    id: 2,
    name: "Nissan Note",
    year: 2017,
    price: 720000,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    mileage: 52000,
    fuel: "Petrol",
    transmission: "CVT",
    make: "Nissan",
    condition: "Good",
    location: "Eldoret",
    featured: true,
  },
  {
    id: 3,
    name: "Honda Fit",
    year: 2019,
    price: 950000,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    mileage: 38000,
    fuel: "Hybrid",
    transmission: "CVT",
    make: "Honda",
    condition: "Excellent",
    location: "Eldoret",
    featured: false,
  },
  {
    id: 4,
    name: "Mazda Demio",
    year: 2016,
    price: 650000,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    mileage: 68000,
    fuel: "Petrol",
    transmission: "Manual",
    make: "Mazda",
    condition: "Good",
    location: "Eldoret",
    featured: false,
  },
  {
    id: 5,
    name: "Toyota Vitz",
    year: 2015,
    price: 580000,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    mileage: 75000,
    fuel: "Petrol",
    transmission: "CVT",
    make: "Toyota",
    condition: "Fair",
    location: "Eldoret",
    featured: false,
  },
  {
    id: 6,
    name: "Subaru Impreza",
    year: 2020,
    price: 1200000,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
    mileage: 25000,
    fuel: "Petrol",
    transmission: "CVT",
    make: "Subaru",
    condition: "Excellent",
    location: "Eldoret",
    featured: true,
  },
]

export default function CarsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [priceRange, setPriceRange] = useState([200000, 1500000])
  const [selectedMake, setSelectedMake] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedFuel, setSelectedFuel] = useState("all")
  const [selectedTransmission, setSelectedTransmission] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("price-low")
  const [showFilters, setShowFilters] = useState(false)

  // Filter cars based on current filters
  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.make.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPrice = car.price >= priceRange[0] && car.price <= priceRange[1]
    const matchesMake = selectedMake === "all" || car.make === selectedMake
    const matchesYear = selectedYear === "all" || car.year.toString() === selectedYear
    const matchesFuel = selectedFuel === "all" || car.fuel === selectedFuel
    const matchesTransmission = selectedTransmission === "all" || car.transmission === selectedTransmission

    return matchesSearch && matchesPrice && matchesMake && matchesYear && matchesFuel && matchesTransmission
  })

  // Sort cars
  const sortedCars = [...filteredCars].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "year-new":
        return b.year - a.year
      case "year-old":
        return a.year - b.year
      case "mileage-low":
        return a.mileage - b.mileage
      default:
        return 0
    }
  })

  const formatPrice = (price: number) => {
    return `KSh ${price.toLocaleString()}`
  }

  const formatMileage = (mileage: number) => {
    return `${mileage.toLocaleString()} km`
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
              <div className="h-6 w-px bg-border" />
              <div>
                <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground">Cars for Sale</h1>
                <p className="text-muted-foreground">{sortedCars.length} cars available</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
              </Button>

              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-80 space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading font-bold text-lg mb-4">Search & Filter</h3>

                {/* Search */}
                <div className="space-y-2 mb-6">
                  <Label htmlFor="search">Search Cars</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Search by make or model..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-4 mb-6">
                  <Label>Price Range</Label>
                  <div className="px-2">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={1500000}
                      min={200000}
                      step={50000}
                      className="w-full"
                    />
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                </div>

                {/* Make */}
                <div className="space-y-2 mb-6">
                  <Label>Make</Label>
                  <Select value={selectedMake} onValueChange={setSelectedMake}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select make" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Makes</SelectItem>
                      <SelectItem value="Toyota">Toyota</SelectItem>
                      <SelectItem value="Nissan">Nissan</SelectItem>
                      <SelectItem value="Honda">Honda</SelectItem>
                      <SelectItem value="Mazda">Mazda</SelectItem>
                      <SelectItem value="Subaru">Subaru</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Year */}
                <div className="space-y-2 mb-6">
                  <Label>Year</Label>
                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Years</SelectItem>
                      <SelectItem value="2020">2020+</SelectItem>
                      <SelectItem value="2019">2019</SelectItem>
                      <SelectItem value="2018">2018</SelectItem>
                      <SelectItem value="2017">2017</SelectItem>
                      <SelectItem value="2016">2016</SelectItem>
                      <SelectItem value="2015">2015</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Fuel Type */}
                <div className="space-y-2 mb-6">
                  <Label>Fuel Type</Label>
                  <Select value={selectedFuel} onValueChange={setSelectedFuel}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select fuel type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Petrol">Petrol</SelectItem>
                      <SelectItem value="Hybrid">Hybrid</SelectItem>
                      <SelectItem value="Diesel">Diesel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Transmission */}
                <div className="space-y-2 mb-6">
                  <Label>Transmission</Label>
                  <Select value={selectedTransmission} onValueChange={setSelectedTransmission}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select transmission" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Automatic">Automatic</SelectItem>
                      <SelectItem value="Manual">Manual</SelectItem>
                      <SelectItem value="CVT">CVT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => {
                    setSearchTerm("")
                    setPriceRange([200000, 1500000])
                    setSelectedMake("all")
                    setSelectedYear("all")
                    setSelectedFuel("all")
                    setSelectedTransmission("all")
                  }}
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort and Results */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">
                  Showing {sortedCars.length} of {cars.length} cars
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <Label htmlFor="sort" className="text-sm">
                  Sort by:
                </Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="year-new">Year: Newest First</SelectItem>
                    <SelectItem value="year-old">Year: Oldest First</SelectItem>
                    <SelectItem value="mileage-low">Mileage: Low to High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Cars Grid/List */}
            <div className={viewMode === "grid" ? "grid md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-6"}>
              {sortedCars.map((car) => (
                <Card
                  key={car.id}
                  className={`group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden ${
                    viewMode === "list" ? "flex" : ""
                  }`}
                >
                  <div className={`relative overflow-hidden ${viewMode === "list" ? "w-80" : ""}`}>
                    <img
                      src={car.image || "/placeholder.svg"}
                      alt={car.name}
                      className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                        viewMode === "list" ? "w-full h-full" : "w-full h-48"
                      }`}
                    />
                    {car.featured && (
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured</Badge>
                    )}
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm hover:bg-background"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>

                  <CardContent className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-heading font-bold text-lg">{car.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {car.year} • {car.condition}
                        </p>
                      </div>
                      <span className="font-heading font-bold text-xl text-primary">{formatPrice(car.price)}</span>
                    </div>

                    <div
                      className={`grid gap-4 mb-6 text-sm text-muted-foreground ${
                        viewMode === "list" ? "grid-cols-4" : "grid-cols-2"
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{car.year}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{formatMileage(car.mileage)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Fuel className="w-4 h-4" />
                        <span>{car.fuel}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>{car.transmission}</span>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Link href={`/cars/${car.id}`} className="flex-1">
                        <Button className="w-full bg-primary hover:bg-primary/90">View Details</Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          window.open(
                            `https://wa.me/254739086042?text=Hi, I'm interested in the ${car.name} (${car.year}) priced at ${formatPrice(car.price)}`,
                            "_blank",
                          )
                        }
                      >
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => window.open("tel:+254739086042", "_self")}>
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* No Results */}
            {sortedCars.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-2">No cars found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search terms to find more cars.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setPriceRange([200000, 1500000])
                    setSelectedMake("all")
                    setSelectedYear("all")
                    setSelectedFuel("all")
                    setSelectedTransmission("all")
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            )}

            {/* Load More */}
            {sortedCars.length > 0 && (
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Cars
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
