'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

export interface Product {
  id: string
  name: string
  price: string
  category: string
  description: string
  image: File | null
  imagePreview: string
}

interface AdminContextType {
  isLoggedIn: boolean
  login: (password: string) => boolean
  logout: () => void
  products: Product[]
  addProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  updateProduct: (id: string, product: Product) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

const ADMIN_PASSWORD = 'DRIP2024' // Simple hardcoded password

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [products, setProducts] = useState<Product[]>([])

  const login = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true)
      return true
    }
    return false
  }

  const logout = () => {
    setIsLoggedIn(false)
  }

  const addProduct = (product: Product) => {
    setProducts([...products, product])
  }

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id))
  }

  const updateProduct = (id: string, product: Product) => {
    setProducts(products.map(p => p.id === id ? product : p))
  }

  return (
    <AdminContext.Provider value={{ isLoggedIn, login, logout, products, addProduct, deleteProduct, updateProduct }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error('useAdmin must be used within AdminProvider')
  }
  return context
}
