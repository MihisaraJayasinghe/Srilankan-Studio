import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Palette, Code, Megaphone, CheckCircle, Clock, Users, Zap } from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We specialize in creating cohesive brand experiences that tell your story authentically. From visual
              identity to digital presence, every touchpoint is crafted with intention and care.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Identity Service */}
      <section id="brand-identity" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Palette className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-foreground">Brand Identity</h2>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Your brand is more than a logo—it's the emotional connection between you and your audience. We create
                  distinctive visual identities that capture your essence and tell your story with authenticity and
                  warmth.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Logo Design & Brand Mark</h4>
                      <p className="text-muted-foreground">Distinctive marks that embody your brand's personality</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Visual Identity System</h4>
                      <p className="text-muted-foreground">Cohesive color palettes, typography, and design elements</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Brand Guidelines</h4>
                      <p className="text-muted-foreground">Comprehensive style guides for consistent application</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Marketing Collateral</h4>
                      <p className="text-muted-foreground">Business cards, letterheads, and branded materials</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>2-4 weeks</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    <span>3 revision rounds</span>
                  </div>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Brand Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="lg:order-first">
                <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                  <div className="text-center">
                    <Badge variant="secondary" className="mb-4">
                      Most Popular
                    </Badge>
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Complete Brand Package</h3>
                    <p className="text-3xl font-bold text-primary mb-4">Starting at $2,500</p>
                    <p className="text-muted-foreground">
                      Everything you need to establish a strong, cohesive brand presence
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Web Development Service */}
      <section id="web-development" className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Code className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-foreground">Web Development</h2>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Modern, responsive websites that perform beautifully across all devices. We build with the latest
                  technologies while prioritizing speed, accessibility, and user experience.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Custom Website Design</h4>
                      <p className="text-muted-foreground">Tailored designs that reflect your brand identity</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Responsive Development</h4>
                      <p className="text-muted-foreground">Optimized for mobile, tablet, and desktop experiences</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Performance Optimization</h4>
                      <p className="text-muted-foreground">Fast loading times and excellent Core Web Vitals</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">SEO Foundation</h4>
                      <p className="text-muted-foreground">Built-in search engine optimization best practices</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>3-6 weeks</span>
                  </div>
                  <div className="flex items-center">
                    <Zap className="h-4 w-4 mr-2" />
                    <span>Next.js & React</span>
                  </div>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Web Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div>
                <Card className="p-8 bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20">
                  <div className="text-center">
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Professional Website</h3>
                    <p className="text-3xl font-bold text-accent mb-4">Starting at $3,500</p>
                    <p className="text-muted-foreground">Custom-built websites that grow with your business</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Marketing Service */}
      <section id="digital-marketing" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Megaphone className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-foreground">Digital Marketing</h2>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Strategic digital campaigns that amplify your message and build meaningful connections with your ideal
                  customers. We focus on authentic storytelling and genuine engagement.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Content Strategy</h4>
                      <p className="text-muted-foreground">Compelling content that resonates with your audience</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Social Media Management</h4>
                      <p className="text-muted-foreground">Authentic social presence across key platforms</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Email Marketing</h4>
                      <p className="text-muted-foreground">Nurturing campaigns that build lasting relationships</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Analytics & Reporting</h4>
                      <p className="text-muted-foreground">Data-driven insights to optimize performance</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>Ongoing</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    <span>Monthly strategy calls</span>
                  </div>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Marketing Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="lg:order-first">
                <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                  <div className="text-center">
                    <Badge variant="secondary" className="mb-4">
                      Most Popular
                    </Badge>
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Marketing Retainer</h3>
                    <p className="text-3xl font-bold text-primary mb-4">Starting at $1,500/mo</p>
                    <p className="text-muted-foreground">Comprehensive digital marketing support and strategy</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">Our Process</h2>
            <p className="text-lg text-muted-foreground">
              Every project begins with understanding your story, your goals, and your audience. Here's how we bring
              your vision to life.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-lg font-serif font-semibold text-foreground mb-2">Discovery</h3>
              <p className="text-muted-foreground text-sm">
                We listen, learn, and understand your unique story and goals
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-lg font-serif font-semibold text-foreground mb-2">Strategy</h3>
              <p className="text-muted-foreground text-sm">
                We develop a tailored approach that aligns with your objectives
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-lg font-serif font-semibold text-foreground mb-2">Creation</h3>
              <p className="text-muted-foreground text-sm">
                We craft beautiful, functional solutions with attention to detail
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">4</span>
              </div>
              <h3 className="text-lg font-serif font-semibold text-foreground mb-2">Launch</h3>
              <p className="text-muted-foreground text-sm">We deliver your project and provide ongoing support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Let's discuss how we can help bring your vision to life. Every great project starts with a conversation.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/contact">Get in Touch</Link>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
