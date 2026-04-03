import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, Calendar, User, ArrowRight, TrendingUp, Car, DollarSign, Shield } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const featuredPost = {
    id: 1,
    title: "Complete Guide to Buying Your First Car in Kenya 2024",
    excerpt:
      "Everything you need to know about purchasing your first vehicle, from budgeting to paperwork and everything in between.",
    image: "/placeholder.svg?height=400&width=600",
    author: "John Kipchoge",
    date: "December 15, 2024",
    readTime: "8 min read",
    category: "Car Buying Guide",
    slug: "complete-guide-buying-first-car-kenya-2024",
  }

  const blogPosts = [
    {
      id: 2,
      title: "5 Signs It's Time to Replace Your Car",
      excerpt: "Learn the key indicators that suggest it might be time to start shopping for a new vehicle.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Mary Wanjiku",
      date: "December 10, 2024",
      readTime: "5 min read",
      category: "Car Maintenance",
      slug: "5-signs-time-replace-your-car",
    },
    {
      id: 3,
      title: "Understanding Car Financing Options in Kenya",
      excerpt: "A comprehensive breakdown of different financing options available for car purchases.",
      image: "/placeholder.svg?height=300&width=400",
      author: "David Mutai",
      date: "December 5, 2024",
      readTime: "6 min read",
      category: "Financing",
      slug: "understanding-car-financing-options-kenya",
    },
    {
      id: 4,
      title: "Best Cars Under 500K in 2024",
      excerpt: "Our top picks for reliable, affordable vehicles that offer great value for money.",
      image: "/placeholder.svg?height=300&width=400",
      author: "John Kipchoge",
      date: "November 28, 2024",
      readTime: "7 min read",
      category: "Car Reviews",
      slug: "best-cars-under-500k-2024",
    },
    {
      id: 5,
      title: "How to Inspect a Used Car Before Buying",
      excerpt: "Essential checklist for evaluating a used car's condition and avoiding costly mistakes.",
      image: "/placeholder.svg?height=300&width=400",
      author: "Grace Akinyi",
      date: "November 20, 2024",
      readTime: "10 min read",
      category: "Car Buying Guide",
      slug: "how-inspect-used-car-before-buying",
    },
    {
      id: 6,
      title: "Car Insurance in Kenya: What You Need to Know",
      excerpt: "Understanding different types of car insurance and choosing the right coverage for your needs.",
      image: "/placeholder.svg?height=300&width=400",
      author: "David Mutai",
      date: "November 15, 2024",
      readTime: "6 min read",
      category: "Insurance",
      slug: "car-insurance-kenya-what-you-need-know",
    },
  ]

  const categories = [
    { name: "Car Buying Guide", count: 12, icon: Car },
    { name: "Financing", count: 8, icon: DollarSign },
    { name: "Car Maintenance", count: 15, icon: Shield },
    { name: "Market Updates", count: 6, icon: TrendingUp },
    { name: "Car Reviews", count: 10, icon: Car },
    { name: "Insurance", count: 5, icon: Shield },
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
              <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground">Car Buying Blog</h1>
              <p className="text-muted-foreground">Tips, guides, and insights for car buyers</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">Expert Car Buying Advice</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Stay informed with our latest insights, tips, and guides to help you make the best car buying decisions.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search articles..." className="pl-10" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <Card className="mb-12 overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="relative">
                <img
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  className="w-full h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured</Badge>
              </div>
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                  <Badge variant="outline">{featuredPost.category}</Badge>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <span>{featuredPost.readTime}</span>
                </div>
                <h3 className="font-heading font-bold text-2xl lg:text-3xl mb-4 group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                <Button className="bg-primary hover:bg-primary/90">
                  Read Full Article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <div className="mb-8">
              <h3 className="font-heading font-bold text-2xl mb-6">Recent Articles</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts.map((post) => (
                  <Link key={post.id} href={`/blog/${post.slug}`}>
                    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                      <div className="relative overflow-hidden">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                          <Badge variant="outline" className="text-xs">
                            {post.category}
                          </Badge>
                          <span>{post.readTime}</span>
                        </div>
                        <h4 className="font-heading font-bold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <User className="w-4 h-4" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{post.date}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {categories.map((category, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <category.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <Badge variant="secondary">{category.count}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Stay Updated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Get the latest car buying tips and market updates delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <Input placeholder="Your email address" type="email" />
                  <Button className="w-full bg-primary hover:bg-primary/90">Subscribe</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-3">We respect your privacy. Unsubscribe at any time.</p>
              </CardContent>
            </Card>

            {/* Popular Posts */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Popular This Month</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {blogPosts.slice(0, 3).map((post, index) => (
                  <div key={post.id} className="flex space-x-3 cursor-pointer group">
                    <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h5>
                      <p className="text-xs text-muted-foreground mt-1">{post.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6 text-center">
                <Car className="w-12 h-12 mx-auto mb-4 text-primary-foreground" />
                <h4 className="font-heading font-bold mb-2">Ready to Buy?</h4>
                <p className="text-sm text-primary-foreground/80 mb-4">
                  Browse our selection of quality cars in your price range.
                </p>
                <Button variant="secondary" size="sm" asChild>
                  <Link href="/cars">View Cars</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
