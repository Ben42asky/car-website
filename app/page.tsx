"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CarCard } from "@/components/car-card"
import { CarSlideshow } from "@/components/car-slideshow"
import { Phone, MessageCircle, Star, MapPin, ChevronRight, Shield, Award, Clock } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { LOCATION_CITY, LOCATION_FULL, SITE_NAME, SITE_NAME_SHORT, SITE_TAGLINE } from "@/lib/site"

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const featuredCars = [
    {
      id: "1",
      name: "Mercedes-Benz GLC-Class 2018 Pearl",
      price: "KSh 7,100,000",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      ],
      year: "2018",
      mileage: "36,000 km",
      fuel: "Petrol",
      transmission: "Automatic",
      location: "Mombasa, Mombasa CBD",
      condition: "Foreign Used",
      description: "Mercedes Glc 43 on offer 360 degrees camera",
      featured: true,
      verified: true,
      negotiable: false,
      views: 245,
      postedTime: "2 days ago",
    },
    {
      id: "2",
      name: "Volkswagen Touareg 2019 Black",
      price: "KSh 9,000,000",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      ],
      year: "2019",
      mileage: "41,000 km",
      fuel: "Petrol",
      transmission: "Automatic",
      location: "Mombasa, Mombasa CBD",
      condition: "Foreign Used",
      description: "Touareg black 2019 Black KDS registered",
      featured: true,
      verified: true,
      negotiable: true,
      views: 189,
      postedTime: "1 day ago",
    },
    {
      id: "3",
      name: "Mercedes-Benz GLE-Class GLE 350d 4MATIC 2018",
      price: "KSh 8,900,000",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      ],
      year: "2018",
      mileage: "42,000 km",
      fuel: "Diesel",
      transmission: "Automatic",
      location: "Mombasa, Mombasa CBD",
      condition: "Foreign Used",
      description: "GLE 350d white Coupe Diesel",
      featured: true,
      verified: true,
      negotiable: false,
      views: 312,
      postedTime: "3 hours ago",
    },
    {
      id: "4",
      name: "Toyota Land Cruiser Prado 2017 Gold",
      price: "KSh 8,400,000",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      ],
      year: "2017",
      mileage: "58,000 km",
      fuel: "Diesel",
      transmission: "Automatic",
      location: "Mombasa, Mombasa CBD",
      condition: "Foreign Used",
      description: "2018 5 seater Leather Sunroof TZG Height control New shape Automatic Diesel",
      featured: true,
      verified: true,
      negotiable: true,
      views: 156,
      postedTime: "5 days ago",
    },
    {
      id: "5",
      name: "Mazda CX-5 2.2 Diesel FWD 2018 Pearl",
      price: "KSh 3,200,000",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      ],
      year: "2018",
      mileage: "45,000 km",
      fuel: "Diesel",
      transmission: "Automatic",
      location: "Mombasa, Mombasa CBD",
      condition: "Foreign Used",
      description: "Mazda cx5 with sunroof Price drop",
      featured: true,
      verified: false,
      negotiable: true,
      views: 89,
      postedTime: "1 week ago",
    },
    {
      id: "6",
      name: "Toyota IST 2005 Blue",
      price: "KSh 560,000",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      ],
      year: "2005",
      mileage: "130,000 km",
      fuel: "Petrol",
      transmission: "Automatic",
      location: "Nyeri, Kieni",
      condition: "Local Used",
      description:
        "A very clean Toyota Ist, well maintained and serviced, accident free, 1300cc, 2wd, auto petro, very...",
      featured: false,
      verified: false,
      negotiable: true,
      views: 67,
      postedTime: "2 weeks ago",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/eldoret.png-ipNioWrJfWnwuoXUaHVqxpoz1XIfyL.jpeg"
                  alt={`${SITE_NAME} logo`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col min-w-0 max-w-[min(100%,14rem)] sm:max-w-md">
                <span className="font-heading font-bold text-sm sm:text-base lg:text-lg text-foreground leading-tight">
                  {SITE_NAME}
                </span>
                <span className="text-xs text-muted-foreground hidden sm:block">{SITE_TAGLINE}</span>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              <Link
                href="/"
                className="text-foreground hover:text-primary transition-all duration-200 font-medium relative group"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link
                href="/cars"
                className="text-foreground hover:text-primary transition-all duration-200 font-medium relative group"
              >
                Cars for Sale
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link
                href="/events"
                className="text-foreground hover:text-primary transition-all duration-200 font-medium relative group"
              >
                Car Events
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link
                href="/about"
                className="text-foreground hover:text-primary transition-all duration-200 font-medium relative group"
              >
                About Us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </Link>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:flex bg-transparent hover:bg-primary border-primary/20 hover:border-primary/40 transition-all duration-200"
                onClick={() => window.open("tel:+254700000000", "_self")}
              >
                <Phone className="w-4 h-4 mr-2" />
                +254 700 000 000
              </Button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur">
              <div className="px-4 py-6 space-y-4">
                <Link href="/" className="block text-foreground hover:text-primary transition-colors font-medium">
                  Home
                </Link>
                <Link href="/cars" className="block text-foreground hover:text-primary transition-colors font-medium">
                  Cars for Sale
                </Link>
                <Link href="/events" className="block text-foreground hover:text-primary transition-colors font-medium">
                  Car Events
                </Link>
                <Link href="/about" className="block text-foreground hover:text-primary transition-colors font-medium">
                  About Us
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-primary/3 to-primary/10 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-6">
                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 transition-all duration-200 animate-pulse"
                >
                  <Shield className="w-3 h-3 mr-1" />
                  Trusted in {LOCATION_CITY}
                </Badge>

                <h1 className="font-heading font-bold text-4xl lg:text-6xl xl:text-7xl text-foreground leading-tight">
                  Cars &amp; Property
                  <span className="text-primary block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                    in Migori
                  </span>
                </h1>

                <p className="text-lg lg:text-xl text-muted-foreground max-w-lg leading-relaxed">
                  Suna Motors lists vehicles and property with photos and clear price tags. Prices vary by listing—browse
                  in person or message us for financing and viewing.
                </p>
              </div>
            </div>

            <div className="relative animate-fade-in-right">
              <CarSlideshow />

              <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl border shadow-2xl backdrop-blur-sm animate-float">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <Star className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-lg text-foreground">500+ Happy Customers</p>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Award className="w-3 h-3 mr-1" />
                      Trusted since 2018
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-primary text-primary-foreground p-4 rounded-2xl shadow-xl animate-bounce-slow">
                <div className="text-center">
                  <div className="font-heading font-bold text-2xl">98%</div>
                  <div className="text-xs opacity-90">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 bg-primary/5 text-primary border-primary/20">
              Shop by Budget
            </Badge>
            <h2 className="font-heading font-bold text-3xl lg:text-5xl text-foreground mb-6">Cars for Every Budget</h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From affordable first cars to luxury vehicles, we have thoroughly inspected cars with warranty and
              financing options available.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                price: "250K - 500K",
                title: "Budget Friendly",
                description: "Perfect first cars and reliable daily drivers. All vehicles inspected and road-worthy.",
                features: ["Warranty Included", "Financing Available", "Free Inspection"],
                gradient: "from-blue-500/10 to-blue-600/5",
                priceFilter: "under-500k",
              },
              {
                price: "500K - 1M",
                title: "Premium Choice",
                description: "Modern features and comfort. The perfect balance of luxury and affordability.",
                features: ["Extended Warranty", "Easy Financing", "Trade-in Accepted"],
                gradient: "from-primary/10 to-primary/5",
                featured: true,
                priceFilter: "500k-1m",
              },
              {
                price: "1M - 1.5M",
                title: "Luxury Selection",
                description: "Top-tier vehicles with advanced features for the discerning buyer.",
                features: ["Full Service History", "Premium Support", "Exclusive Deals"],
                gradient: "from-purple-500/10 to-purple-600/5",
                priceFilter: "1m-1.5m",
              },
            ].map((category, index) => (
              <Card
                key={index}
                className={`group hover:shadow-2xl transition-all duration-500 cursor-pointer border-2 hover:border-primary/30 hover:-translate-y-2 ${category.featured ? "ring-2 ring-primary/20 scale-105" : ""}`}
              >
                <CardContent className="p-8 text-center relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-50`}></div>
                  <div className="relative z-10">
                    {category.featured && (
                      <Badge className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                        Most Popular
                      </Badge>
                    )}

                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                      <span className="text-2xl font-heading font-bold text-primary">
                        {category.price.split(" - ")[0]}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-xl mb-2">{category.title}</h3>
                    <p className="text-lg font-semibold text-primary mb-4">{category.price}</p>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{category.description}</p>

                    <div className="space-y-2 mb-6">
                      {category.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center justify-center text-sm text-muted-foreground">
                          <Shield className="w-3 h-3 mr-2 text-primary" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent transition-all duration-300 hover:scale-105"
                      onClick={() => (window.location.href = `/cars?price=${category.priceFilter}`)}
                    >
                      View Cars
                      <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section id="cars" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">Featured Cars</h2>
              <p className="text-lg text-muted-foreground">Hand-picked vehicles with the best value for money</p>
            </div>
            <Button variant="outline" className="hidden sm:flex bg-transparent" asChild>
              <Link href="/cars">View All Cars</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl mb-4">Why Choose {SITE_NAME_SHORT}?</h2>
            <p className="text-primary-foreground/80">Trusted by thousands of satisfied customers across Kenya</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Cars Sold", icon: Star },
              { number: "6+", label: "Years Experience", icon: Award },
              { number: "98%", label: "Customer Satisfaction", icon: Shield },
              { number: "24/7", label: "Customer Support", icon: Clock },
            ].map((stat, index) => (
              <div key={index} className="group hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 bg-primary-foreground/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-foreground/20 transition-colors">
                  <stat.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-4xl lg:text-5xl font-heading font-bold mb-2">{stat.number}</div>
                <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-heading font-bold text-sm">{SITE_NAME_SHORT}</span>
                </div>
                <span className="font-heading font-bold text-lg sm:text-xl">{SITE_NAME}</span>
              </div>
              <p className="text-secondary-foreground/80">
                Your trusted partner for cars and property in {LOCATION_CITY}. Clear pricing, photos, and honest
                service.
              </p>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-secondary-foreground/80">
                <li>
                  <Link href="/" className="hover:text-secondary-foreground transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/cars" className="hover:text-secondary-foreground transition-colors">
                    Cars for Sale
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-secondary-foreground transition-colors">
                    Car Events
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-secondary-foreground transition-colors">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-4">Categories</h4>
              <ul className="space-y-2 text-secondary-foreground/80">
                <li>
                  <Link href="/cars?price=under-500k" className="hover:text-secondary-foreground transition-colors">
                    Under 500K
                  </Link>
                </li>
                <li>
                  <Link href="/cars?price=500k-1m" className="hover:text-secondary-foreground transition-colors">
                    Under 1M
                  </Link>
                </li>
                <li>
                  <Link href="/cars?price=1m-1.5m" className="hover:text-secondary-foreground transition-colors">
                    Under 1.5M
                  </Link>
                </li>
                <li>
                  <Link href="/cars?price=luxury" className="hover:text-secondary-foreground transition-colors">
                    Luxury Cars
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-4">Contact Info</h4>
              <div className="space-y-3 text-secondary-foreground/80">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+254 700 000 000</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{LOCATION_FULL}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-secondary-foreground/60">
            <p>&copy; 2024 {SITE_NAME}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
