'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAdmin, Product } from '@/app/contexts/AdminContext'
import { Trash2, LogOut } from 'lucide-react'

export default function AdminDashboard() {
  const router = useRouter()
  const { isLoggedIn, logout, products, addProduct, deleteProduct } = useAdmin()
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/admin')
    }
  }, [isLoggedIn, router])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.price || !formData.category || !formData.description) {
      alert('Please fill in all fields')
      return
    }

    if (!imagePreview) {
      alert('Please upload a product image')
      return
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name,
      price: formData.price,
      category: formData.category,
      description: formData.description,
      image: imageFile,
      imagePreview: imagePreview,
    }

    addProduct(newProduct)

    // Reset form
    setFormData({ name: '', price: '', category: '', description: '' })
    setImageFile(null)
    setImagePreview('')
    setSuccessMessage('Product added successfully!')
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  const handleLogout = () => {
    logout()
    router.push('/admin')
  }

  if (!isLoggedIn) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <main className="min-h-screen text-foreground" style={{ backgroundImage: 'url(/streetwear-bg.jpg)', backgroundAttachment: 'fixed', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="min-h-screen bg-black/70">
        {/* Header */}
        <div className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-muted/30">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image src="/drip-logo.png" alt="DRIP Logo" width={100} height={60} className="h-12 w-auto" />
              <h1 className="text-2xl font-black">Collection Manager</h1>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center gap-2"
            >
              <LogOut size={18} />
              Logout
            </Button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Upload Form */}
            <div className="md:col-span-1">
              <div className="bg-card border border-muted rounded-lg p-6 sticky top-32">
                <h2 className="text-2xl font-black mb-6">Add New Product</h2>

                {successMessage && (
                  <div className="bg-green-500/20 border border-green-500 text-green-200 px-4 py-2 rounded mb-4">
                    {successMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">Product Name</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Vintage Logo Tee"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Price</label>
                    <Input
                      type="text"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="e.g., ₹499"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Category</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-secondary border border-muted rounded text-foreground"
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="T-Shirts">T-Shirts</option>
                      <option value="Hoodies">Hoodies</option>
                      <option value="Jackets">Jackets</option>
                      <option value="Polos">Polos</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Limited Edition">Limited Edition</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Product details..."
                      rows={3}
                      className="w-full px-3 py-2 bg-secondary border border-muted rounded text-foreground resize-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Product Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="w-full"
                      required
                    />
                    {imagePreview && (
                      <div className="mt-2 relative w-full h-40 rounded overflow-hidden border border-muted">
                        <Image
                          src={imagePreview}
                          alt="Preview"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-accent hover:bg-red-700 text-white font-bold"
                  >
                    Add Product
                  </Button>
                </form>
              </div>
            </div>

            {/* Products List */}
            <div className="md:col-span-2">
              <h2 className="text-2xl font-black mb-6">Current Collection ({products.length})</h2>

              {products.length === 0 ? (
                <div className="bg-card border border-muted rounded-lg p-12 text-center">
                  <p className="text-muted-foreground text-lg mb-4">No products added yet.</p>
                  <p className="text-muted-foreground">Start by adding your first product using the form on the left.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {products.map(product => (
                    <div key={product.id} className="bg-card border border-muted rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                      {product.imagePreview && (
                        <div className="relative w-full h-48 bg-secondary">
                          <Image
                            src={product.imagePreview}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                        <p className="text-accent font-bold mb-2">{product.price}</p>
                        <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="w-full flex items-center justify-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 px-3 py-2 rounded transition-colors"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
