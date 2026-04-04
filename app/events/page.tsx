"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock, Users, Car, Phone, MessageCircle } from "lucide-react"
import Link from "next/link"
import { SITE_NAME_SHORT } from "@/lib/site"

export default function EventsPage() {
  const upcomingEvents = [
    {
      id: "1",
      title: `${SITE_NAME_SHORT} Car Show 2024`,
      date: "March 15, 2024",
      time: "10:00 AM - 6:00 PM",
      location: "Migori Stadium grounds",
      description: "Join us for our annual car show featuring the latest models, classic cars, and special deals.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      category: "Car Show",
      attendees: "500+",
      featured: true,
    },
    {
      id: "2",
      title: "Test Drive Weekend",
      date: "March 22-23, 2024",
      time: "9:00 AM - 5:00 PM",
      location: `${SITE_NAME_SHORT} Showroom, Migori`,
      description: "Experience our premium collection with extended test drives and special financing offers.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      category: "Test Drive",
      attendees: "200+",
      featured: false,
    },
    {
      id: "3",
      title: "Car Maintenance Workshop",
      date: "April 5, 2024",
      time: "2:00 PM - 5:00 PM",
      location: `${SITE_NAME_SHORT} Service Center, Migori`,
      description: "Learn essential car maintenance tips from our expert mechanics. Free for all customers.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png",
      category: "Workshop",
      attendees: "100+",
      featured: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 via-primary/3 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
              Car Events
            </Badge>
            <h1 className="font-heading font-bold text-4xl lg:text-6xl text-foreground mb-6">Upcoming Car Events</h1>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
              Join us for exciting car events, shows, and workshops. Connect with fellow car enthusiasts and discover
              amazing deals.
            </p>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <Card
                key={event.id}
                className={`group hover:shadow-xl transition-all duration-300 ${event.featured ? "ring-2 ring-primary/20" : ""}`}
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {event.featured && (
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured Event</Badge>
                  )}
                  <Badge variant="secondary" className="absolute top-4 right-4 bg-background/90">
                    {event.category}
                  </Badge>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl font-heading">{event.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{event.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-2 text-primary" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-2 text-primary" />
                      {event.attendees} Expected
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button
                      className="flex-1"
                      onClick={() => {
                        const message = `Hi! I'm interested in attending the ${event.title} event on ${event.date}. Can you provide more details?`
                        window.open(`https://wa.me/2540739086042?text=${encodeURIComponent(message)}`, "_blank")
                      }}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Register
                    </Button>
                    <Button variant="outline" onClick={() => window.open("tel:+2540739086042", "_self")}>
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Car Facts Blog Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
              Car Facts
            </Badge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">Fun Car Facts</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover amazing and surprising facts about cars that will blow your mind!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "The World's First Car",
                fact: "The first car was invented in 1885 by Karl Benz. It had only 3 wheels and could reach a top speed of 16 km/h!",
                icon: "🚗",
                category: "History",
              },
              {
                title: "Fastest Production Car",
                fact: "The Bugatti Chiron Super Sport 300+ can reach 490 km/h (304 mph), making it faster than most airplanes during takeoff!",
                icon: "🏎️",
                category: "Speed",
              },
              {
                title: "Most Expensive Car",
                fact: "A 1955 Mercedes-Benz 300 SLR sold for $142 million in 2022, making it the most expensive car ever sold!",
                icon: "💎",
                category: "Luxury",
              },
              {
                title: "Car Colors Psychology",
                fact: "White is the most popular car color worldwide (39%), followed by black (19%) and gray (13%). Red cars are statistically more likely to get speeding tickets!",
                icon: "🎨",
                category: "Psychology",
              },
              {
                title: "Electric Car History",
                fact: "Electric cars aren't new! The first electric car was built in 1891, and by 1900, 38% of all cars in the US were electric!",
                icon: "⚡",
                category: "Technology",
              },
              {
                title: "Car Manufacturing",
                fact: "Toyota produces about 10 million cars per year - that's roughly 1 car every 3 seconds, 24/7!",
                icon: "🏭",
                category: "Manufacturing",
              },
            ].map((item, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl">{item.icon}</span>
                    <Badge variant="outline" className="text-xs">
                      {item.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-heading">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{item.fact}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const message = `Hi! I'd love to learn more fun car facts and stay updated with ${SITE_NAME_SHORT}!`
                window.open(`https://wa.me/2540739086042?text=${encodeURIComponent(message)}`, "_blank")
              }}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Share Your Car Facts
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl lg:text-4xl mb-6">Don't Miss Our Next Event</h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Stay updated with our latest events and be the first to know about exclusive car deals and workshops.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                const message = "Hi! I'd like to stay updated about upcoming car events and exclusive deals."
                window.open(`https://wa.me/2540739086042?text=${encodeURIComponent(message)}`, "_blank")
              }}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Get Event Updates
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/cars">
                <Car className="w-5 h-5 mr-2" />
                Browse Cars
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
