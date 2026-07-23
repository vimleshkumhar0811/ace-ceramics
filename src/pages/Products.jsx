import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import ProductCard from '../components/ui/ProductCard'
import { api } from '../services/api'

const Products = () => {
  const [searchParams] = useSearchParams()
  const filterParam = searchParams.get('filter')
  
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const [prods, cats] = await Promise.all([api.getProducts(), api.getCategories()])
      setProducts(prods)
      setCategories(cats)
      setLoading(false)
    }
    fetchData()
  }, [])

  const filteredProducts = filterParam 
    ? products.filter(p => filterParam === 'size' || filterParam === 'surface' || p.category.toLowerCase().includes(filterParam.replace('-', ' ')))
    : selectedCategory === 'all' 
      ? products 
      : products.filter(p => p.category.toLowerCase().includes(selectedCategory.replace('-', ' ')))

  return (
    <Layout seo={{ title: filterParam ? `${filterParam.charAt(0).toUpperCase() + filterParam.slice(1)} Collection - Premium Tiles` : 'Our Products - Premium Tiles Collection', description: 'Explore our comprehensive range of premium ceramic, porcelain, floor, and wall tiles.' }}>
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920" alt="Products" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {filterParam ? `${filterParam.charAt(0).toUpperCase() + filterParam.slice(1)} Collection` : 'Our Products'}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {filterParam ? `Browse our extensive range of tiles organized by ${filterParam}` : 'Discover our extensive collection of premium tiles designed for every space and style'}
            </p>
          </motion.div>
        </Container>
      </section>

      {!filterParam && (
        <Section bgColor="card">
          <Container>
            <SectionHeader title="Product Categories" subtitle="Browse our diverse range of tile categories" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category, index) => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.slug)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-xl text-center transition-all border ${
                    selectedCategory === category.slug
                      ? 'bg-primary text-white border-primary shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                      : 'bg-[#0f172a] text-gray-300 border-white/10 hover:border-primary/50 hover:text-white'
                  }`}
                >
                  <span className="font-semibold text-sm">{category.name}</span>
                </motion.button>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section bgColor="main">
        <Container>
          <SectionHeader title={filterParam ? 'All Products' : `${selectedCategory === 'all' ? 'All' : categories.find(c => c.slug === selectedCategory)?.name} Products`} subtitle={`Showing ${filteredProducts.length} products`} />
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-[#1e293b] aspect-[4/3] rounded-2xl mb-4" />
                  <div className="h-4 bg-[#1e293b] rounded w-3/4 mb-2" />
                  <div className="h-4 bg-[#1e293b] rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-12 bg-[#1e293b] rounded-2xl border border-white/5">
              <p className="text-gray-400 text-lg">No products found in this category.</p>
            </div>
          )}
        </Container>
      </Section>
    </Layout>
  )
}

export default Products