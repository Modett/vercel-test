import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProductListing from '@/components/ProductListing'
import EditorialSection from '@/components/EditorialSection'
import BrandPhilosophy from '@/components/BrandPhilosophy'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProductListing />
        <EditorialSection />
        <BrandPhilosophy />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

