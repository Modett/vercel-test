import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80)',
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-4">
        <h2 className="text-5xl md:text-7xl font-serif text-gray-100 mb-8 tracking-wide">
          Quiet luxury. Timeless craft.
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/collections"
            className="px-8 py-3 border-2 border-gray-100 text-gray-100 text-sm tracking-wider hover:bg-gray-100 hover:text-gray-900 transition-all duration-300"
          >
            SHOP COLLECTION
          </Link>
          <Link
            href="/journal"
            className="px-8 py-3 border-2 border-gray-100 text-gray-100 text-sm tracking-wider hover:bg-gray-100 hover:text-gray-900 transition-all duration-300"
          >
            OUR JOURNAL
          </Link>
        </div>
      </div>
    </section>
  )
}

