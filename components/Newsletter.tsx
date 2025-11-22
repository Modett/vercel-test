'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log('Subscribing:', email)
    setEmail('')
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-light text-gray-100 mb-4">
          Join the Modern Muse community
        </h2>
        <p className="text-sm text-gray-400 mb-8">
          Get the latest fashion trends and exclusive offers
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 bg-transparent border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-gray-900 text-xs tracking-wider hover:bg-gray-100 transition-colors"
            >
              SUBSCRIBE
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            By subscribing, you agree to our Privacy Policy and consent to receive updates from us.
          </p>
        </form>
      </div>
    </section>
  )
}

