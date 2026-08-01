import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import ProductCard from '../components/ui/ProductCard'
import { api } from '../services/api'
import bannerImage from '/src/assets/images/15.jpeg'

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
      try {
        const [prods, cats] = await Promise.all([
          api.getProducts(),
          api.getCategories()
        ])
        setProducts(prods)
        setCategories(cats)
      } catch (err) {
        console.error('Failed to fetch data:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // FIXED FILTERING LOGIC
  const filteredProducts = filterParam 
    ? products.filter(p => {
        if (filterParam === 'size') return p.category_slug === 'by-size'
        if (filterParam === 'surface') return p.category_slug === 'by-surface'
        if (filterParam === 'space') return p.category_slug === 'by-space'
        // Fallback for any other text-based filter
        return p.category.toLowerCase().includes(filterParam.replace('-', ' '))
      })
    : selectedCategory === 'all' 
      ? products 
      : products.filter(p => p.category_slug === selectedCategory || p.category.toLowerCase().includes(selectedCategory.replace('-', ' ')))

  // Determine the page title based on the filter
  const getPageTitle = () => {
    if (filterParam === 'size') return 'By Size Collection'
    if (filterParam === 'surface') return 'By Surface Collection'
    if (filterParam === 'space') return 'By Space Collection'
    if (filterParam) return `${filterParam.charAt(0).toUpperCase() + filterParam.slice(1)} Collection`
    return selectedCategory === 'all' ? 'Our Products' : 'Category Products'
  }

  const getPageSubtitle = () => {
    if (filterParam === 'size') return 'Browse our extensive range of tiles organized by size'
    if (filterParam === 'surface') return 'Browse our extensive range of tiles organized by surface finish'
    if (filterParam === 'space') return 'Browse our extensive range of tiles organized by application space'
    if (filterParam) return `Browse our extensive range of ${filterParam} tiles`
    return selectedCategory === 'all' 
      ? 'Discover our extensive collection of premium tiles designed for every space and style' 
      : `Explore our ${selectedCategory.replace('-', ' ')} collection`
  }

  return (
    <Layout seo={{ title: `${getPageTitle()} - Premium Tiles`, description: getPageSubtitle() }}>
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={bannerImage} alt="Products" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-6">
              {getPageTitle()}
            </h1>
            <p className="text-xl text-primary/70 max-w-2xl mx-auto">
              {getPageSubtitle()}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Only show category filters if we are NOT using the ?filter= query param */}
      {!filterParam && (
        <Section bgColor="card">
          <Container>
            <SectionHeader title="Product Categories" subtitle="Browse our diverse range of tile categories" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
              <motion.button
                onClick={() => setSelectedCategory('all')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 rounded-xl text-center transition-all border ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                    : 'bg-main text-primary border-primary/20 hover:border-primary/50 hover:text-primary-dark'
                }`}
              >
                <span className="font-semibold text-sm">All Products</span>
              </motion.button>
              {categories.map((category, index) => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.slug)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-xl text-center transition-all border ${
                    selectedCategory === category.slug
                      ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                      : 'bg-main text-primary border-primary/20 hover:border-primary/50 hover:text-primary-dark'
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
          <SectionHeader 
            title={filterParam ? 'Filtered Products' : `${selectedCategory === 'all' ? 'All' : categories.find(c => c.slug === selectedCategory)?.name} Products`} 
            subtitle={`Showing ${filteredProducts.length} products`} 
          />
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-card aspect-[4/3] rounded-2xl mb-4" />
                  <div className="h-4 bg-card rounded w-3/4 mb-2" />
                  <div className="h-4 bg-card rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-16 bg-card rounded-2xl border border-primary/10">
              <p className="text-primary/70 text-lg mb-4">No products found matching this filter.</p>
              <a href="/products" className="text-primary hover:text-primary-dark font-medium underline">
                View all products
              </a>
            </div>
          )}
        </Container>
      </Section>
    </Layout>
  )
}

export default Products