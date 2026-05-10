'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { X, Heart, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/app/contexts/CartContext'

interface ProductModalProps {
  product: {
    id: string
    name: string
    image: string
    price: number
    category: string
    description: string
  }
  isOpen: boolean
  onClose: () => void
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { addItem, wishlist, toggleWishlist } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('M')
  const [showAddedNotification, setShowAddedNotification] = useState(false)

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size: selectedSize,
      category: product.category,
    })
    setShowAddedNotification(true)
    setTimeout(() => setShowAddedNotification(false), 2000)
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">{product.name}</h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-6 grid md:grid-cols-2 gap-6">
            {/* Product Image */}
            <div className="flex items-center justify-center bg-secondary rounded-lg overflow-hidden h-96">
              <Image
                src={product.image}
                alt={product.name}
                width={300}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold text-accent">₹{product.price}</span>
                  <span className="text-sm text-muted-foreground">{product.category}</span>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {product.description || 'Premium streetwear piece from DRIP collection. High-quality materials and authentic street culture vibes.'}
                </p>

                {/* Size Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-3">Select Size</label>
                  <div className="grid grid-cols-6 gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 px-3 rounded border transition-colors ${
                          selectedSize === size
                            ? 'bg-accent text-accent-foreground border-accent'
                            : 'border-border hover:border-foreground text-foreground'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-3">Quantity</label>
                  <div className="flex items-center gap-3 w-fit border border-border rounded-lg p-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1 hover:bg-secondary rounded transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-bold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1 hover:bg-secondary rounded transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground text-base py-6 flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </Button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`px-6 py-3 rounded border transition-colors ${
                    wishlist.includes(product.id)
                      ? 'bg-accent/20 border-accent text-accent'
                      : 'border-border hover:border-foreground text-foreground'
                  }`}
                >
                  <Heart
                    size={20}
                    fill={wishlist.includes(product.id) ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Added to Cart Notification */}
      {showAddedNotification && (
        <div className="fixed bottom-6 right-6 bg-accent text-accent-foreground px-6 py-3 rounded-lg shadow-lg animate-pulse z-50">
          Added to cart! ✓
        </div>
      )}
    </>
  )
}
