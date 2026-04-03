"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, MessageCircle, MapPin, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  const handleWhatsAppClick = (message?: string) => {
    const defaultMessage = message || "Hi! I'd like to inquire about your cars. Can you help me?"
    const whatsappUrl = `https://wa.me/2540739086042?text=${encodeURIComponent(defaultMessage)}`
    window.open(whatsappUrl, "_blank")
  }

  const handleCallClick = () => {
    window.location.href = "tel:+2540739086042"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
            <div className="h-6 w-px bg-border" />
            <div>
              <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground">Contact Us</h1>
              <p className="text-muted-foreground">Get in touch with our team</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our team is here to help you find the right vehicle within your budget. Contact us through any of the
            methods below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card
            className="group hover:shadow-lg transition-all duration-300 cursor-pointer"
            onClick={() => handleWhatsAppClick()}
          >
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                <MessageCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">WhatsApp</h3>
              <p className="text-muted-foreground mb-4">
                Get instant responses to your questions. Available 24/7 for quick inquiries.
              </p>
              <p className="font-semibold text-primary">+254 739 086 042</p>
              <Button className="mt-4 bg-green-600 hover:bg-green-700 text-white">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat on WhatsApp
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer" onClick={handleCallClick}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">Phone Call</h3>
              <p className="text-muted-foreground mb-4">
                Speak directly with our sales team for detailed information and personalized service.
              </p>
              <p className="font-semibold text-primary">+254 739 086 042</p>
              <Button className="mt-4 bg-primary hover:bg-primary/90">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-16">
          <CardContent className="p-0">
            <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-2">Visit Our Showroom</h3>
                <p className="text-muted-foreground mb-2">Eldoret-Nakuru Highway</p>
                <p className="text-muted-foreground mb-2">Opposite Moi University</p>
                <p className="text-muted-foreground">Eldoret, Kenya</p>
                <div className="mt-4 space-y-1">
                  <p className="text-sm text-muted-foreground">Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p className="text-sm text-muted-foreground">Saturday: 8:00 AM - 5:00 PM</p>
                  <p className="text-sm text-muted-foreground">Sunday: 9:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-heading font-bold text-sm">EGC</span>
                </div>
                <span className="font-heading font-bold text-xl">Eldoret Got Cars</span>
              </div>
              <p className="text-secondary-foreground/80">
                Your trusted partner for quality cars in Eldoret. We make car buying simple and affordable.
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
                  <span>+254 739 086 042</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Eldoret, Kenya</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-secondary-foreground/60">
            <p>&copy; 2024 Eldoret Got Cars. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
