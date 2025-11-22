import Link from 'next/link'
import ProductCard from './ProductCard'
import { Product } from '@/types'

const products: Product[] = [
  {
    id: '1',
    name: 'Crispy silk shirt',
    price: 1200.00,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
    colors: ['#8B7355', '#A8C5A8', '#B8D4E3'],
  },
  {
    id: '2',
    name: 'Flowing linen dress',
    price: 950.00,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
    colors: ['#F5C2C7', '#E8D5C4', '#D4C5B9'],
  },
  {
    id: '3',
    name: 'Tailored pantsuit',
    price: 1800.00,
    image: 'https://images.unsplash.com/photo-1485968579580-b6d5eeacf8ce?w=800&q=80',
    colors: ['#4A4A4A', '#2C2C2C', '#6B6B6B'],
  },
  {
    id: '4',
    name: 'Elegant white dress',
    price: 1100.00,
    image: 'https://images.unsplash.com/photo-1566479179817-2785b8f83e0a?w=800&q=80',
    colors: ['#FFFFFF', '#F5F5F5', '#E8E8E8'],
  },
  {
    id: '5',
    name: 'Sleek vest ensemble',
    price: 1400.00,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
    colors: ['#4A4A4A', '#6B6B6B', '#8B8B8B'],
  },
  {
    id: '6',
    name: 'Cable knit sweater',
    price: 750.00,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
    colors: ['#F5E6D3', '#D4A574', '#C97D60'],
  },
]

export default function ProductListing() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div className="mb-4 md:mb-0">
            <p className="text-xs text-gray-400 tracking-wider mb-2">BEST SELLING</p>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
              INVESTMENT PIECES
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl">
              Born from subtle complexity. Crafted for the woman who values quiet confidence.
            </p>
          </div>
          <Link
            href="/collections"
            className="px-6 py-2 border border-gray-900 text-gray-900 text-xs tracking-wider hover:bg-gray-900 hover:text-white transition-colors self-start md:self-auto"
          >
            VIEW ALL
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Shop All Link */}
        <div className="text-center">
          <Link
            href="/collections/investment-pieces"
            className="text-sm text-gray-900 tracking-wider hover:underline inline-flex items-center gap-2"
          >
            SHOP ALL INVESTMENT PIECES
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

