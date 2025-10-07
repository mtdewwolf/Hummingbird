'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Star,
  Sparkles,
  Droplets,
  Wind,
  Shield,
  Users,
  Calendar,
  ArrowRight,
  X,
  Menu
} from 'lucide-react'

// Icon components
function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  )
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  )
}

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const href = target.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const element = document.querySelector(href)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }

    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        alert('Message sent successfully! We will contact you within 24 hours.')
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: ''
        })
      } else {
        alert(result.error || 'Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      alert('Failed to send message. Please try again.')
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Navigation */}
      <nav className="fixed top-0 w-full glass-strong z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-glass-dark">Hummingbird Cleaning</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-glass-dark hover:text-emerald-400 transition-colors">Home</a>
              <a href="#services" className="text-glass-dark hover:text-emerald-400 transition-colors">Services</a>
              <a href="#about" className="text-glass-dark hover:text-emerald-400 transition-colors">About</a>
              <a href="#contact" className="text-glass-dark hover:text-emerald-400 transition-colors">Contact</a>
              <Button className="glass-emerald text-white hover:bg-emerald-600/30">
                Get Quote
              </Button>
            </div>

            <Button 
              variant="outline" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
          
          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden glass-light border-t border-white/10">
              <div className="px-4 py-2 space-y-1">
                <a href="#home" className="block px-3 py-2 text-glass-dark hover:text-emerald-400 hover:bg-white/10 rounded-md">Home</a>
                <a href="#services" className="block px-3 py-2 text-glass-dark hover:text-emerald-400 hover:bg-white/10 rounded-md">Services</a>
                <a href="#about" className="block px-3 py-2 text-glass-dark hover:text-emerald-400 hover:bg-white/10 rounded-md">About</a>
                <a href="#contact" className="block px-3 py-2 text-glass-dark hover:text-emerald-400 hover:bg-white/10 rounded-md">Contact</a>
                <Button className="w-full glass-emerald text-white hover:bg-emerald-600/30 mt-2">
                  Get Quote
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 glass-emerald text-emerald-800 hover:bg-emerald-600/30">
                Professional Cleaning Services
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6" style={{animation: 'pulse-glow 3s ease-in-out infinite'}}>
                Hummingbird
                <span className="text-emerald-300"> Cleaning</span>
              </h1>
              <p className="text-xl text-glass-dark mb-8">
                Professional Cleaning Services - Sparkling Clean, Every Time
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="glass-emerald text-white hover:bg-emerald-600/30 text-lg px-8">
                  Book Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="glass text-glass-dark hover:bg-white/20 text-lg px-8">
                  Get Free Quote
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">500+</div>
                  <div className="text-sm text-glass-dark">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">5★</div>
                  <div className="text-sm text-glass-dark">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">24/7</div>
                  <div className="text-sm text-glass-dark">Service</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 glass-strong rounded-3xl transform rotate-3"></div>
              <div className="relative glass-card rounded-3xl overflow-hidden shadow-2xl" style={{animation: 'float 6s ease-in-out infinite'}}>
                <img 
                  src="/clean-living-room.jpg" 
                  alt="Professional Cleaning Service" 
                  className="w-full h-full object-cover mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 glass-emerald text-emerald-800 hover:bg-emerald-600/30">
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Comprehensive Cleaning Solutions
            </h2>
            <p className="text-xl text-glass-dark max-w-3xl mx-auto">
              From routine maintenance to deep cleaning, we offer services that meet every need and budget.
            </p>
          </div>

          {/* Main Service Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="glass-card glass-hover border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center mb-4">
                  <HomeIcon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-glass-dark mb-3">Residential Cleaning</h3>
                <p className="text-glass-dark mb-4">
                  Complete home cleaning services including kitchens, bathrooms, bedrooms, and living areas.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Deep cleaning
                  </li>
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Regular maintenance
                  </li>
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Move in/out cleaning
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card glass-hover border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center mb-4">
                  <BuildingIcon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-glass-dark mb-3">Commercial Cleaning</h3>
                <p className="text-glass-dark mb-4">
                  Professional cleaning solutions for offices, retail spaces, and commercial properties.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Office cleaning
                  </li>
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Retail spaces
                  </li>
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Post-construction
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card glass-hover border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center mb-4">
                  <Droplets className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-glass-dark mb-3">Specialized Services</h3>
                <p className="text-glass-dark mb-4">
                  Specialized cleaning solutions including carpet, window, and post-construction cleaning.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Carpet cleaning
                  </li>
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Window washing
                  </li>
                  <li className="flex items-center text-sm text-glass-dark">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                    Pressure washing
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Comprehensive Service Types Grid */}
          <div className="glass-light rounded-2xl p-8">
            <h3 className="text-2xl font-bold gradient-text mb-8 text-center">
              All Types of Properties We Serve
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <HomeIcon className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Residential Homes</h4>
                <p className="text-xs text-glass-dark mt-1">Complete home cleaning</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <BuildingIcon className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Airbnb Homes</h4>
                <p className="text-xs text-glass-dark mt-1">Short-term rental cleaning</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <Shield className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Healthcare Facilities</h4>
                <p className="text-xs text-glass-dark mt-1">Medical-grade cleaning</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <Users className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Temp Housing</h4>
                <p className="text-xs text-glass-dark mt-1">Relocation programs</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <HomeIcon className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Retirement Homes</h4>
                <p className="text-xs text-glass-dark mt-1">Senior living facilities</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <BuildingIcon className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Industrial Cleaning</h4>
                <p className="text-xs text-glass-dark mt-1">Heavy-duty cleaning</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <Droplets className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Fitness Centers</h4>
                <p className="text-xs text-glass-dark mt-1">Gym & facility cleaning</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <BuildingIcon className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Schools</h4>
                <p className="text-xs text-glass-dark mt-1">Educational facilities</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <BuildingIcon className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Office Cleaning</h4>
                <p className="text-xs text-glass-dark mt-1">Corporate spaces</p>
              </div>

              <div className="text-center group cursor-pointer">
                <div className="aspect-square glass-card rounded-xl p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                    <Shield className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h4 className="font-semibold text-glass-dark text-sm">Financial Institutions</h4>
                <p className="text-xs text-glass-dark mt-1">Banks & offices</p>
              </div>
            </div>
          </div>

          {/* Service Showcase with Images */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <Card className="glass-card glass-hover overflow-hidden border-0 shadow-lg">
              <div className="aspect-video">
                <img 
                  src="/office-cleaning.jpg" 
                  alt="Office Cleaning Service" 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-glass-dark mb-2">Office Cleaning</h3>
                <p className="text-glass-dark">
                  Professional cleaning for corporate environments, ensuring a clean and productive workspace.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card glass-hover overflow-hidden border-0 shadow-lg">
              <div className="aspect-video">
                <img 
                  src="/carpet-cleaning.jpg" 
                  alt="Carpet Cleaning Service" 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-glass-dark mb-2">Carpet Cleaning</h3>
                <p className="text-glass-dark">
                  Deep carpet cleaning using professional equipment to remove dirt, stains, and allergens.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card glass-hover overflow-hidden border-0 shadow-lg">
              <div className="aspect-video">
                <img 
                  src="/window-cleaning.jpg" 
                  alt="Window Cleaning Service" 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-glass-dark mb-2">Window Cleaning</h3>
                <p className="text-glass-dark">
                  Professional window washing services for residential and commercial properties.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 glass-emerald text-emerald-800 hover:bg-emerald-600/30">
              Why Choose Us
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Comprehensive Cleaning Solutions
            </h2>
            <p className="text-xl text-glass-dark max-w-3xl mx-auto">
              We provide professional cleaning services for all types of properties with attention to detail and quality.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="aspect-square glass-card rounded-2xl overflow-hidden">
                <img 
                  src="/cleaning-supplies.jpg" 
                  alt="Professional Cleaning Supplies" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-glass-dark mb-2">Professional Equipment</h3>
                  <p className="text-glass-dark">
                    We use state-of-the-art cleaning equipment and high-quality supplies to ensure the best results.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-glass-dark mb-2">Trained Professionals</h3>
                  <p className="text-glass-dark">
                    Our cleaning team is fully trained, background-checked, and committed to excellence.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-glass-dark mb-2">Insured & Bonded</h3>
                  <p className="text-glass-dark">
                    Fully insured and bonded for your peace of mind and protection.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-glass-dark mb-2">Flexible Scheduling</h3>
                  <p className="text-glass-dark">
                    Available 24/7 to accommodate your schedule and cleaning needs.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wind className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-glass-dark mb-2">Eco-Friendly</h3>
                  <p className="text-glass-dark">
                    We use environmentally friendly cleaning products that are safe for your family and pets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 glass-emerald text-emerald-800 hover:bg-emerald-600/30">
                About Us
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
                Your Trusted Cleaning Partner
              </h2>
              <p className="text-lg text-glass-dark mb-6">
                At Hummingbird Cleaning, we take pride in delivering exceptional cleaning services that exceed expectations. With years of experience and a commitment to excellence, we've become the preferred choice for residential and commercial cleaning solutions.
              </p>
              <p className="text-lg text-glass-dark mb-8">
                Our team of trained professionals uses eco-friendly products and state-of-the-art equipment to ensure your space is not just clean, but healthy and welcoming.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <Shield className="w-6 h-6 text-emerald-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-glass-dark">Insured & Bonded</h4>
                    <p className="text-sm text-glass-dark">Fully covered for your peace of mind</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="w-6 h-6 text-emerald-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-glass-dark">Professional Team</h4>
                    <p className="text-sm text-glass-dark">Trained and background-checked staff</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Wind className="w-6 h-6 text-emerald-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-glass-dark">Eco-Friendly</h4>
                    <p className="text-sm text-glass-dark">Green cleaning products</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-6 h-6 text-emerald-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-glass-dark">Flexible Scheduling</h4>
                    <p className="text-sm text-glass-dark">Available when you need us</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-emerald-100 to-teal-100 rounded-3xl overflow-hidden">
                <img 
                  src="/cleaning-team.jpg" 
                  alt="Professional Cleaning Team" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 glass-emerald text-emerald-800 hover:bg-emerald-600/30">
              Testimonials
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card glass-hover border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-glass-dark mb-4">
                  "Exceptional service! Our office has never looked better. The team is professional, thorough, and always on time."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 glass-emerald rounded-full mr-3"></div>
                  <div>
                    <div className="font-semibold text-glass-dark">Sarah Johnson</div>
                    <div className="text-sm text-glass-dark">Office Manager</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card glass-hover border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-glass-dark mb-4">
                  "I've tried many cleaning services, but Hummingbird is by far the best. They pay attention to every detail."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 glass-emerald rounded-full mr-3"></div>
                  <div>
                    <div className="font-semibold text-glass-dark">Michael Chen</div>
                    <div className="text-sm text-glass-dark">Homeowner</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card glass-hover border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-glass-dark mb-4">
                  "Reliable, affordable, and thorough. They've been cleaning our retail space for over a year now!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 glass-emerald rounded-full mr-3"></div>
                  <div>
                    <div className="font-semibold text-glass-dark">Emily Davis</div>
                    <div className="text-sm text-glass-dark">Store Owner</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 glass-emerald text-emerald-800 hover:bg-emerald-600/30">
              Get In Touch
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Ready for a Cleaner Space?
            </h2>
            <p className="text-xl text-glass-dark">
              Contact us today for a free quote and experience the Hummingbird difference.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Card className="glass-card glass-hover border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold gradient-text mb-6">Send Us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-glass-dark mb-2">
                        Name
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-glass-dark mb-2">
                        Email
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-glass-dark mb-2">
                        Phone
                      </label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-glass-dark mb-2">
                        Service Type
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      >
                        <option value="">Select a service</option>
                        <option value="residential">Residential Homes</option>
                        <option value="airbnb">Airbnb Homes</option>
                        <option value="healthcare">Healthcare Facilities</option>
                        <option value="temp-housing">Temp Housing Relocation</option>
                        <option value="retirement">Retirement Homes</option>
                        <option value="industrial">Industrial Cleaning</option>
                        <option value="fitness">Fitness Centers</option>
                        <option value="schools">Schools & Academic Facilities</option>
                        <option value="office">Office Cleaning</option>
                        <option value="financial">Financial Institutions</option>
                        <option value="carpet">Carpet Cleaning</option>
                        <option value="window">Window Cleaning</option>
                        <option value="deep-cleaning">Deep Cleaning</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-glass-dark mb-2">
                        Message
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your cleaning needs..."
                        rows={4}
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-8">
              <Card className="glass-card glass-hover border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-glass-dark mb-1">Call Us</h4>
                      <p className="text-glass-dark">(555) 123-4567</p>
                      <p className="text-sm text-glass-dark">Mon-Fri: 8AM-6PM, Sat: 9AM-4PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card glass-hover border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-glass-dark mb-1">Email Us</h4>
                      <p className="text-glass-dark">info@hummingbirdcleaning.com</p>
                      <p className="text-sm text-glass-dark">We respond within 24 hours</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card glass-hover border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 glass-emerald rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-glass-dark mb-1">Service Area</h4>
                      <p className="text-glass-dark">Greater Metropolitan Area</p>
                      <p className="text-sm text-glass-dark">Residential & Commercial</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card glass-hover border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-6 h-6 text-emerald-600" />
                    <div>
                      <h4 className="font-semibold text-glass-dark">Quick Booking</h4>
                      <p className="text-sm text-glass-dark">Schedule your cleaning in just 2 minutes!</p>
                    </div>
                  </div>
                  <Button className="w-full mt-4 glass-emerald text-white hover:bg-emerald-600/30">
                    Book Online Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-strong text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-glass">Hummingbird Cleaning</span>
              </div>
              <p className="text-gray-400">
                Professional cleaning services you can trust. Making spaces sparkle since 2020.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-glass">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Residential Homes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Airbnb Homes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Healthcare Facilities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">All Services</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-glass">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Testimonials</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-glass">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  (555) 123-4567
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  info@superbbirdcleaning.com
                </li>
                <li className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Greater Metro Area
                </li>
              </ul>
            </div>
          </div>
          
          <Separator className="my-8 glass-border" />
          
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-glass text-sm">
              © 2024 Hummingbird Cleaning Service. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-glass hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-glass hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}