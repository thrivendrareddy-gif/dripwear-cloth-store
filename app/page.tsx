'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { MapPin, Phone, Mail, Heart, Star, Instagram, ShoppingCart } from 'lucide-react'
import { ProductModal } from '@/components/ProductModal'
import { CartDrawer } from '@/components/CartDrawer'
import { useCart } from '@/app/contexts/CartContext'

export default function Home() {
  const { itemCount } = useCart()
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  return (
    <main className="min-h-screen text-foreground" style={{ backgroundImage: 'url(/streetwear-bg.jpg)', backgroundAttachment: 'fixed', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="min-h-screen bg-black/70">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-muted/30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Image src="/drip-logo.png" alt="DRIP Streetwear Logo" width={120} height={80} className="h-16 w-auto" />
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#products" className="hover:text-accent transition-colors">Collections</Link>
            <Link href="#contact" className="hover:text-accent transition-colors">Contact</Link>
          </nav>
          <button onClick={() => setIsCartOpen(true)} className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
            <ShoppingCart size={24} className="text-accent" />
            {itemCount > 0 && (
              <span className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background via-secondary to-background">
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-40">
          <div className="space-y-8 text-center">
            <div className="inline-block px-4 py-2 bg-muted rounded-full text-sm tracking-wider">
              PREMIUM GENTS WEAR
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-balance">
              DRIP<br />STREETWEAR
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Authentic street culture meets premium quality. Wear what speaks to your soul.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a
                href="https://www.instagram.com/drip_wear__77"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded font-bold hover:opacity-90 transition-opacity"
              >
                <Instagram className="w-5 h-5" />
                Follow on Instagram
              </a>
              <a
                href="tel:8019624282"
                className="inline-flex items-center justify-center gap-2 border-2 border-foreground px-8 py-3 rounded font-bold hover:bg-foreground hover:text-background transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
              Featured Collections
            </h2>
            <p className="text-muted-foreground text-lg">
              Explore our latest drops and exclusive releases
            </p>
          </div>

          {/* Featured Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
            {[
              { id: '1', name: 'Gray Stripes', image: '/product-1-gray-stripes.png', price: 799, category: 'Classic Essentials' },
              { id: '2', name: 'Crude Blue', image: '/product-2-crude-blue.png', price: 899, category: 'Graphic Tees' },
              { id: '3', name: 'Crude Navy', image: '/product-3-crude-navy.png', price: 899, category: 'Graphic Tees' },
              { id: '4', name: 'Urban Brown', image: '/product-4-urban-brown.png', price: 849, category: 'Distressed Prints' },
              { id: '5', name: 'Arterre', image: '/product-5-arterre-gray.png', price: 1199, category: 'Designer Collab' },
              { id: '6', name: 'Track Jacket', image: '/product-6-track-jacket.png', price: 1499, category: 'Vintage Vibes' },
              { id: '7', name: 'H&M Yellow', image: '/product-7-hm-yellow.png', price: 749, category: 'Bright Essentials' },
              { id: '8', name: 'White Polo', image: '/product-8-polo-white.png', price: 899, category: 'Premium Polos' },
              { id: '9', name: 'Umbro Beige', image: '/product-9-umbro-beige.png', price: 799, category: 'Retro Sports' },
              { id: '10', name: 'Nike Gray', image: '/product-10-nike-gray.png', price: 649, category: 'Sports Classics' },
              { id: '11', name: 'Maverick Racing', image: '/product-11-maverick-racing.png', price: 949, category: 'Vintage Graphics' },
              { id: '12', name: 'Brandiameg', image: '/product-12-brandiameg-orange.png', price: 1099, category: 'Gothic Prints' },
              { id: '13', name: 'Organic', image: '/product-13-organic-gray.png', price: 799, category: 'Distressed Tees' },
              { id: '14', name: 'Spiritual', image: '/product-14-spiritual-green.png', price: 949, category: 'Premium Prints' },
              { id: '15', name: 'Fleetwood Mac', image: '/product-15-fleetwood-cream.png', price: 999, category: 'Band Tees' },
            ].map((product) => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="group cursor-pointer"
              >
                <div className="aspect-square rounded-lg mb-3 overflow-hidden bg-secondary flex items-center justify-center group-hover:shadow-lg transition-all">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="text-sm font-bold mb-1">{product.name}</h3>
                <p className="text-xs text-muted-foreground">₹{product.price}</p>
              </div>
            ))}
          </div>

          {/* Collection Categories */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Category 1 */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-secondary to-muted aspect-square rounded-lg mb-4 flex items-center justify-center text-foreground text-center p-4 group-hover:shadow-lg transition-shadow">
                <div className="text-3xl font-black text-accent">15+ Styles</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Timeless Pieces</h3>
              <p className="text-muted-foreground">Essential tees and basics that never go out of style</p>
            </div>

            {/* Category 2 */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-accent/20 to-accent/5 aspect-square rounded-lg mb-4 flex items-center justify-center text-accent text-center p-4 group-hover:shadow-lg transition-shadow">
                <div className="text-3xl font-black">Limited Drops</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Exclusive Releases</h3>
              <p className="text-muted-foreground">Premium limited edition streetwear pieces</p>
            </div>

            {/* Category 3 */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-muted/50 to-secondary/70 aspect-square rounded-lg mb-4 flex items-center justify-center text-foreground text-center p-4 group-hover:shadow-lg transition-shadow">
                <div className="text-3xl font-black">Vintage</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Retro Vibes</h3>
              <p className="text-muted-foreground">Curated vintage and retro-inspired pieces</p>
            </div>
          </div>

          {/* Collection Categories */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-muted to-secondary aspect-square rounded-lg mb-4 flex items-center justify-center text-muted-foreground text-center p-4 group-hover:shadow-lg transition-shadow">
                <div className="text-4xl font-black">Urban Style</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Core Collection</h3>
              <p className="text-muted-foreground">Essential pieces for everyday street culture</p>
            </div>

            {/* Product 2 */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-accent/20 to-accent/5 aspect-square rounded-lg mb-4 flex items-center justify-center text-accent text-center p-4 group-hover:shadow-lg transition-shadow">
                <div className="text-4xl font-black">Limited Drops</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Exclusive Releases</h3>
              <p className="text-muted-foreground">Premium limited edition streetwear pieces</p>
            </div>

            {/* Product 3 */}
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-muted/50 to-secondary/70 aspect-square rounded-lg mb-4 flex items-center justify-center text-foreground text-center p-4 group-hover:shadow-lg transition-shadow">
                <div className="text-4xl font-black">Accessories</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Complete The Look</h3>
              <p className="text-muted-foreground">Hats, bags, and essentials to elevate your fit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Testimonials */}
      <section className="py-20 md:py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
              Why DRIP
            </h2>
            <p className="text-muted-foreground text-lg">
              Trusted by streetwear enthusiasts across India
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Stats */}
            <div className="text-center">
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-3xl font-black mb-2">5.0★</p>
              <p className="text-muted-foreground">Customer Rating</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-black text-accent mb-2">100%</div>
              <p className="text-muted-foreground">Authentic Quality</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-black mb-2">Fast</div>
              <p className="text-muted-foreground">Quick Delivery Across India</p>
            </div>
          </div>

          {/* Testimonials */}
          <div className="space-y-6">
            <div className="bg-background p-8 rounded-lg border border-border">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg mb-4">
                &quot;DRIP delivers exactly what street culture is about. The quality is unmatched and the pieces are fire. Definitely my go-to for streetwear.&quot;
              </p>
              <p className="font-bold">Arjun K. - Bangalore</p>
            </div>

            <div className="bg-background p-8 rounded-lg border border-border">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg mb-4">
                &quot;Finally found a streetwear brand that understands the culture. The designs are bold, the quality is premium, and the customer service is excellent.&quot;
              </p>
              <p className="font-bold">Rohan M. - Bangalore</p>
            </div>

            <div className="bg-background p-8 rounded-lg border border-border">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg mb-4">
                &quot;Been a fan since day one. Every drop is carefully curated and the pieces always deliver. This is authentic streetwear.&quot;
              </p>
              <p className="font-bold">Vishal S. - Bangalore</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section with Working Links */}
      <section id="contact" className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
              Connect With DRIP
            </h2>
            <p className="text-muted-foreground text-lg">
              Multiple ways to reach out and stay updated
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Methods */}
            <div className="space-y-6">
              <div className="bg-secondary p-6 rounded-lg border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <Phone className="w-6 h-6 text-accent flex-shrink-0" />
                  <h3 className="text-xl font-bold">Call Us</h3>
                </div>
                <a
                  href="tel:8019624282"
                  className="text-lg hover:text-accent transition-colors font-semibold"
                >
                  8019624282
                </a>
                <p className="text-sm text-muted-foreground mt-2">Quick response for orders and queries</p>
              </div>

              <div className="bg-secondary p-6 rounded-lg border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <Mail className="w-6 h-6 text-accent flex-shrink-0" />
                  <h3 className="text-xl font-bold">Email</h3>
                </div>
                <a
                  href="mailto:dripstreetwearhub@gmail.com"
                  className="text-lg hover:text-accent transition-colors font-semibold break-all"
                >
                  dripstreetwearhub@gmail.com
                </a>
                <p className="text-sm text-muted-foreground mt-2">Send us your inquiries anytime</p>
              </div>

              <div className="bg-secondary p-6 rounded-lg border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <Instagram className="w-6 h-6 text-accent flex-shrink-0" />
                  <h3 className="text-xl font-bold">Instagram</h3>
                </div>
                <a
                  href="https://www.instagram.com/drip_wear__77"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg hover:text-accent transition-colors font-semibold"
                >
                  @drip_wear__77
                </a>
                <p className="text-sm text-muted-foreground mt-2">Follow for latest drops and content</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <div className="bg-accent text-accent-foreground p-8 rounded-lg">
                <h3 className="text-2xl font-black mb-4">WhatsApp Us</h3>
                <p className="mb-6 text-sm">Get instant responses for orders and custom inquiries</p>
                <a
                  href="https://wa.me/918019624282"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center bg-accent-foreground text-accent px-6 py-3 rounded font-bold hover:opacity-90 transition-opacity"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <div className="bg-secondary p-8 rounded-lg border-2 border-accent">
                <h3 className="text-2xl font-black mb-4">Visit Our Store</h3>
                <p className="mb-6 text-sm">Experience DRIP in person at our Bangalore location</p>
                <a
                  href="https://maps.google.com/?q=70+Hennagara+Main+Gate+Rd+Bommasandra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full gap-2 bg-foreground text-background px-6 py-3 rounded font-bold hover:opacity-90 transition-opacity"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </a>
                <p className="text-xs text-muted-foreground mt-4">
                  70, Hennagara Main Gate Rd, Bommasandra Industrial Area, Kithiganahalli, Bangalore, Karnataka 560099
                </p>
              </div>

              <div className="bg-secondary p-8 rounded-lg border border-border">
                <h3 className="text-2xl font-black mb-4">Pay with PhonePe</h3>
                <p className="mb-6 text-sm">Secure and easy payment option available</p>
                <div className="text-sm text-muted-foreground font-mono bg-background p-3 rounded">
                  80196242825
                </div>
                <p className="text-xs text-muted-foreground mt-4">Use this UPI ID for PhonePe payments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground border-t border-border">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-2xl font-black mb-4">DRIP</h4>
              <p className="text-sm text-primary-foreground/70">
                Authentic streetwear for the culture. Premium gents wear crafted with purpose.
              </p>
            </div>

            <div>
              <h5 className="font-bold mb-4">Quick Links</h5>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li><Link href="#products" className="hover:text-primary-foreground transition">Collections</Link></li>
                <li><Link href="#contact" className="hover:text-primary-foreground transition">Contact</Link></li>
                <li><a href="https://www.instagram.com/drip_wear__77" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition">Instagram</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-4">Contact Info</h5>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li><a href="tel:8019624282" className="hover:text-primary-foreground transition">8019624282</a></li>
                <li><a href="mailto:dripstreetwearhub@gmail.com" className="hover:text-primary-foreground transition">Email Us</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-4">Location</h5>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                70, Hennagara Main Gate Rd<br />
                Bommasandra, Bangalore<br />
                Karnataka 560099, India
              </p>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
            <p>&copy; 2024 DRIP Streetwear. All rights reserved. | Authentic Street Culture</p>
          </div>
        </div>
      </footer>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </main>
  )
}
