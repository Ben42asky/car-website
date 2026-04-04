import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, User, Clock, Share2, Heart, MessageCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { SITE_NAME, SITE_NAME_SHORT } from "@/lib/site"

export default function BlogPostPage() {
  // Sample blog post data - in a real app, this would be fetched based on the slug
  const post = {
    title: "Complete Guide to Buying Your First Car in Kenya 2024",
    content: `
      <p>Buying your first car is an exciting milestone, but it can also be overwhelming. With so many options available and various factors to consider, it's important to approach the process with knowledge and preparation.</p>
      
      <h2>1. Determine Your Budget</h2>
      <p>Before you start shopping, establish a realistic budget. Consider not just the purchase price, but also:</p>
      <ul>
        <li>Insurance costs</li>
        <li>Registration and licensing fees</li>
        <li>Maintenance and repairs</li>
        <li>Fuel costs</li>
        <li>Parking fees</li>
      </ul>
      
      <h2>2. Research Different Models</h2>
      <p>Take time to research different car models that fit your budget and needs. Consider factors like:</p>
      <ul>
        <li>Fuel efficiency</li>
        <li>Reliability ratings</li>
        <li>Maintenance costs</li>
        <li>Resale value</li>
        <li>Available parts and service centers</li>
      </ul>
      
      <h2>3. Inspect Before You Buy</h2>
      <p>Whether buying from a dealer or private seller, always inspect the car thoroughly:</p>
      <ul>
        <li>Check the exterior for dents, rust, or paint issues</li>
        <li>Inspect the interior for wear and functionality</li>
        <li>Test drive the vehicle in different conditions</li>
        <li>Review maintenance records</li>
        <li>Consider getting a professional inspection</li>
      </ul>
      
      <h2>4. Understand the Paperwork</h2>
      <p>Make sure you understand all the required documentation:</p>
      <ul>
        <li>Logbook (Certificate of Registration)</li>
        <li>Valid insurance certificate</li>
        <li>Transfer forms</li>
        <li>KRA PIN certificate</li>
        <li>National ID copies</li>
      </ul>
      
      <h2>5. Consider Financing Options</h2>
      <p>If you need financing, explore different options:</p>
      <ul>
        <li>Bank loans</li>
        <li>Dealer financing</li>
        <li>Hire purchase agreements</li>
        <li>Personal loans</li>
      </ul>
      
      <p>Remember, buying a car is a significant investment. Take your time, do your research, and don't rush into a decision. At ${SITE_NAME}, we're here to help guide you through the process and ensure you find the perfect vehicle for your needs and budget.</p>
    `,
    author: "John Kipchoge",
    date: "December 15, 2024",
    readTime: "8 min read",
    category: "Car Buying Guide",
    image: "/placeholder.svg?height=400&width=800",
    tags: ["First Car", "Car Buying", "Kenya", "Budget", "Tips"],
  }

  const relatedPosts = [
    {
      id: 2,
      title: "5 Signs It's Time to Replace Your Car",
      image: "/placeholder.svg?height=200&width=300",
      slug: "5-signs-time-replace-your-car",
    },
    {
      id: 3,
      title: "Understanding Car Financing Options in Kenya",
      image: "/placeholder.svg?height=200&width=300",
      slug: "understanding-car-financing-options-kenya",
    },
    {
      id: 4,
      title: "Best Cars Under 500K in 2024",
      image: "/placeholder.svg?height=200&width=300",
      slug: "best-cars-under-500k-2024",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/blog" className="flex items-center text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
            <Badge variant="outline">{post.category}</Badge>
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <h1 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-6">{post.title}</h1>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {post.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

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
        </header>

        {/* Featured Image */}
        <div className="mb-8">
          <img
            src={post.image || "/placeholder.svg"}
            alt={post.title}
            className="w-full h-64 lg:h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <div className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        {/* Article Footer */}
        <footer className="border-t pt-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">{post.author}</p>
                <p className="text-sm text-muted-foreground">Car Expert & {SITE_NAME_SHORT} Founder</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                Discuss
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* CTA */}
          <Card className="bg-primary text-primary-foreground mb-12">
            <CardContent className="p-8 text-center">
              <h3 className="font-heading font-bold text-xl mb-4">Ready to Find Your Perfect Car?</h3>
              <p className="text-primary-foreground/80 mb-6">
                Browse our selection of quality vehicles in the 250K-1.5M range and find your ideal car today.
              </p>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/cars">Browse Our Cars</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Related Posts */}
          <div>
            <h3 className="font-heading font-bold text-2xl mb-6">Related Articles</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <div className="relative overflow-hidden">
                    <img
                      src={relatedPost.image || "/placeholder.svg"}
                      alt={relatedPost.title}
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                      {relatedPost.title}
                    </h4>
                    <Button variant="ghost" size="sm" className="mt-2 p-0 h-auto text-primary">
                      Read More
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </footer>
      </article>
    </div>
  )
}
