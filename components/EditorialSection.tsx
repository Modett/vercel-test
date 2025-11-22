import Link from 'next/link'

export default function EditorialSection() {
  return (
    <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1920&q=80)',
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-4">
        <div className="space-y-8">
          <div>
            <p className="text-xs text-gray-300 tracking-wider mb-2">SIGNATURE</p>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">COLLECTIONS</h2>
            <div className="w-24 h-px bg-white mx-auto"></div>
          </div>
          <div>
            <p className="text-xs text-gray-300 tracking-wider mb-2">BEHIND THE CRAFT</p>
            <h2 className="text-4xl md:text-6xl font-serif text-white">THE JOURNAL</h2>
          </div>
        </div>
      </div>
    </section>
  )
}

