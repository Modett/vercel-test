'use client'

import { useState } from 'react'
import Link from 'next/link'

const philosophyImages = [
  'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80',
  'https://images.unsplash.com/photo-1582142306909-195724d66291?w=800&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
]

export default function BrandPhilosophy() {
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % philosophyImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + philosophyImages.length) % philosophyImages.length)
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Carousel */}
          <div className="relative">
            <div className="aspect-square overflow-hidden bg-gray-100">
              <div 
                className="w-full h-full bg-cover bg-center transition-opacity duration-500"
                style={{
                  backgroundImage: `url(${philosophyImages[currentImage]})`,
                }}
              />
            </div>
            
            {/* Carousel Controls */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {philosophyImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImage ? 'bg-gray-900 w-8' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
              aria-label="Previous image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
              aria-label="Next image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              A philosophy of buying fewer better pieces. We craft investment-quality garments 
              from the finest natural fabrics designed to endure for years, not seasons.
            </p>
            <Link
              href="/philosophy"
              className="inline-flex items-center gap-2 text-sm text-gray-900 tracking-wider hover:underline"
            >
              LEARN MORE
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

