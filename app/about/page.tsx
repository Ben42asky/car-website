import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Users, Award, Shield, Heart } from "lucide-react"
import Link from "next/link"
import { LOCATION_CITY, SITE_NAME } from "@/lib/site"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "John Kipchoge",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=300&width=300",
      experience: "15+ years in automotive",
      description: "Passionate about connecting people with their perfect vehicles.",
    },
    {
      name: "Mary Wanjiku",
      role: "Sales Manager",
      image: "/placeholder.svg?height=300&width=300",
      experience: "8+ years in sales",
      description: "Expert in matching customers with their ideal cars within budget.",
    },
    {
      name: "David Mutai",
      role: "Finance Specialist",
      image: "/placeholder.svg?height=300&width=300",
      experience: "10+ years in finance",
      description: "Helps customers secure the best financing options available.",
    },
    {
      name: "Grace Akinyi",
      role: "Customer Service",
      image: "/placeholder.svg?height=300&width=300",
      experience: "5+ years in service",
      description: "Ensures every customer has an exceptional experience with us.",
    },
  ]

  const milestones = [
    { year: "2018", event: "Suna Motors Founded", description: "Started with a vision for quality cars and property in Migori" },
    { year: "2019", event: "100 Sales", description: "Reached our first major milestone" },
    { year: "2021", event: "Expanded Showroom", description: "Moved to a larger location in Migori town" },
    { year: "2022", event: "Digital Platform", description: "Launched online browsing and inquiry for cars and listings" },
    { year: "2023", event: "500+ Happy Customers", description: "Celebrated serving over 500 satisfied customers" },
    { year: "2024", event: "Award Winner", description: `Recognized as a leading dealer in ${LOCATION_CITY}` },
  ]

  const values = [
    {
      icon: Shield,
      title: "Trust & Transparency",
      description: "We believe in honest dealings and transparent pricing. No hidden fees, no surprises.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Every decision we make is centered around providing the best experience for our customers.",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "All our vehicles undergo thorough inspection to ensure they meet our high standards.",
    },
    {
      icon: Users,
      title: "Community Focus",
      description: `We're proud to serve the ${LOCATION_CITY} community and contribute to local economic growth.`,
    },
  ]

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
              <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground">About Us</h1>
              <p className="text-muted-foreground">Learn about our story and mission</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 mb-4">
            Trusted Since 2018
          </Badge>
          <h2 className="font-heading font-bold text-3xl lg:text-5xl text-foreground mb-6">
            Your Trusted Partner in
            <span className="text-primary block">Finding the Perfect Car</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At {SITE_NAME}, we believe everyone deserves access to quality vehicles and property at fair prices. For over
            6 years, we've been helping families and individuals in {LOCATION_CITY} find the right car or property within
            their budget.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="text-4xl font-heading font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Cars Sold</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="text-4xl font-heading font-bold text-primary mb-2">6+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="text-4xl font-heading font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Customer Satisfaction</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="text-4xl font-heading font-bold text-primary mb-2">4.8</div>
              <div className="text-muted-foreground">Average Rating</div>
            </CardContent>
          </Card>
        </div>

        {/* Our Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="font-heading font-bold text-2xl lg:text-3xl mb-6">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                {SITE_NAME} was founded in 2018 with a simple mission: to make quality cars and property accessible to
                everyone in our community. What started as a small operation has grown into one of {LOCATION_CITY}'s
                trusted dealerships.
              </p>
              <p>
                Our founder, John Kipchoge, recognized that many people struggled to find reliable vehicles and fairly
                priced property. He set out to change that by building a business that prioritizes transparency, clear
                pricing, and customer service above all else.
              </p>
              <p>
                Today, we're proud to have helped over 500 families find the right car or property. Every listing is
                presented with photos and price tags so you know what to expect before you visit.
              </p>
            </div>
          </div>
          <div className="relative">
            <img src="/placeholder.svg?height=400&width=600" alt="Suna Motors showroom" className="rounded-lg shadow-xl" />
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-lg border shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Award Winning</p>
                  <p className="text-sm text-muted-foreground">Best Dealer 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="font-heading font-bold text-2xl lg:text-3xl text-foreground mb-4">Our Values</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and shape how we serve our customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-heading font-bold text-lg mb-3">{value.title}</h4>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-12 text-center">
            <h3 className="font-heading font-bold text-2xl lg:text-3xl mb-4">Ready to Find Your Perfect Car?</h3>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Join the hundreds of satisfied customers who have found their ideal vehicle with us. Let our experienced
              team help you find the perfect car within your budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/cars">Browse Our Cars</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <Link href="/contact">Contact Us Today</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
