"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // You would typically send this to your backend or email service
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
              Let's Create Something <span className="text-primary">Beautiful</span> Together
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ready to bring your vision to life? We'd love to hear about your project and explore how we can help you
              tell your story with authenticity and warmth.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="border-border/50">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Start Your Project</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            placeholder="Your full name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="your@email.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company/Organization</Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => handleChange("company", e.target.value)}
                          placeholder="Your company name (optional)"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="service">Service Interested In *</Label>
                          <Select onValueChange={(value) => handleChange("service", value)} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="brand-identity">Brand Identity</SelectItem>
                              <SelectItem value="web-development">Web Development</SelectItem>
                              <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                              <SelectItem value="multiple">Multiple Services</SelectItem>
                              <SelectItem value="consultation">Consultation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="budget">Project Budget</Label>
                          <Select onValueChange={(value) => handleChange("budget", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-2500">Under $2,500</SelectItem>
                              <SelectItem value="2500-5000">$2,500 - $5,000</SelectItem>
                              <SelectItem value="5000-10000">$5,000 - $10,000</SelectItem>
                              <SelectItem value="10000-plus">$10,000+</SelectItem>
                              <SelectItem value="discuss">Let's discuss</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Tell Us About Your Project *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleChange("message", e.target.value)}
                          placeholder="Share your vision, goals, and any specific requirements you have in mind..."
                          rows={6}
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <Card className="border-border/50">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-4">Get in Touch</h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <Mail className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">Email</p>
                          <p className="text-muted-foreground">hello@srilankastudio.com</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Phone className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">Phone</p>
                          <p className="text-muted-foreground">+1 (555) 123-4567</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <MapPin className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-foreground">Location</p>
                          <p className="text-muted-foreground">Remote & Global</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-4">Response Time</h3>
                    <div className="flex items-start">
                      <Clock className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">We typically respond within</p>
                        <p className="text-muted-foreground">24 hours during business days</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-3">Ready to Start?</h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      Not sure which service you need? Book a free 30-minute consultation to discuss your goals and
                      explore the best approach for your project.
                    </p>
                    <Button
                      variant="outline"
                      className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
                    >
                      Schedule Consultation
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                  How long does a typical project take?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Project timelines vary based on scope and complexity. Brand identity projects typically take 2-4
                  weeks, websites 3-6 weeks, and marketing campaigns are ongoing with monthly strategy reviews.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                  Do you work with international clients?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We work with clients globally and are experienced in remote collaboration. We adapt our communication
                  schedule to work across different time zones.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                  What's included in your pricing?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our pricing includes all design and development work, revisions, project management, and initial
                  launch support. We provide detailed proposals outlining exactly what's included.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                  Can you help with ongoing maintenance?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Yes! We offer ongoing support and maintenance packages for websites, as well as retainer options for
                  continuous marketing and brand development support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
