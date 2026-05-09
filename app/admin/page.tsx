'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAdmin } from '@/app/contexts/AdminContext'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()
  const { isLoggedIn, login } = useAdmin()

  if (isLoggedIn) {
    router.push('/admin/dashboard')
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (login(password)) {
      router.push('/admin/dashboard')
    } else {
      setError('Invalid password. Please try again.')
      setPassword('')
    }
  }

  return (
    <main className="min-h-screen text-foreground" style={{ backgroundImage: 'url(/streetwear-bg.jpg)', backgroundAttachment: 'fixed', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="min-h-screen bg-black/70 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-card border border-muted rounded-lg p-8">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <Image src="/drip-logo.png" alt="DRIP Logo" width={120} height={80} className="h-16 w-auto" />
            </div>

            {/* Title */}
            <h1 className="text-3xl font-black text-center mb-2">DRIP Admin</h1>
            <p className="text-center text-muted-foreground mb-8">Manage Your Collections</p>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="password" className="block text-sm font-bold mb-2">
                  Admin Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full"
                  autoFocus
                />
              </div>

              {error && (
                <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-2 rounded">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-red-700 text-white font-bold py-2"
              >
                Login to Dashboard
              </Button>
            </form>

            {/* Info */}
            <div className="mt-8 pt-6 border-t border-muted">
              <p className="text-xs text-muted-foreground text-center">
                This is the owner&apos;s only area for managing product collections. Unauthorized access is prohibited.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
