import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container } from '../../components/common/Section'
import { api } from '../../services/api'

const BySize = () => {
  const { size } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  
  const sizes = {
    '200-x-1200-mm': { name: '200 x 1200 mm', products: 24 },
    '600-x-600-mm': { name: '600 x 600 mm', products: 48 },
    '600-x-600-x-12-mm': { name: '600 x 600 x 12 mm', products: 36 },
    '600-x-1200-mm': { name: '600 x 1200 mm', products: 52 },
    '600-x-1800-mm': { name: '600 x 1800 mm', products: 28 },
    '800-x-1600-mm': { name: '800 x 1600 mm', products: 32 },
    '1200-x-1200-mm': { name: '1200 x 1200 mm', products: 20 },
    '1200-x-1800-x-9-mm': { name: '1200 x 1800 x 9 mm', products: 16 },
    '1200-x-1800-x-15-mm': { name: '1200 x 1800 x 15 mm', products: 12 }
  }

  const currentSize = sizes[size] || { name: 'Tile Size', products: 0 }

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const allProducts = await api.getProducts()
        
        // STRICT FILTER: 
        // 1. Product MUST belong to the 'by-size' category
        // 2. Product's sizes array MUST include the current size name
        const filteredProducts = allProducts.filter(product => 
          product.category_slug === 'by-size' && 
          product.sizes && product.sizes.some(s => 
            s.toLowerCase().includes(currentSize.name.toLowerCase())
          )
        )
        
        setProducts(filteredProducts)
      } catch (error) {
        console.error('Failed to fetch products:', error)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    
    fetchProducts()
  }, [size, currentSize.name])

  return (
    <Layout seo={{ title: `${currentSize.name} - Premium Tiles`, description: `Explore our ${currentSize.name} tile collection` }}>
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920" alt="Background" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-4">{currentSize.name}</h1>
            <p className="text-xl text-primary/70">
              {loading ? 'Loading products...' : `${products.length} Designs Available`}
            </p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-card aspect-square rounded-2xl mb-4" />
                  <div className="h-4 bg-card rounded w-3/4 mb-2" />
                  <div className="h-4 bg-card rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-primary/70 text-xl mb-4">No products found for {currentSize.name}</p>
              <Link to="/products" className="text-primary hover:text-primary-dark font-medium underline">
                View all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group bg-card rounded-2xl overflow-hidden border border-primary/10 card-shadow"
                >
                  <div className="aspect-square overflow-hidden relative">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute bottom-4 left-4 right-4"
                    >
                      <Link 
                        to={`/products/${product.id}`} 
                        className="block w-full bg-primary text-white py-3 px-4 rounded-xl font-semibold text-center hover:bg-primary-dark transition-colors shadow-lg"
                      >
                        View Details
                      </Link>
                    </motion.div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-main mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <span className="inline-block px-3 py-1 bg-primary/5 text-primary/70 rounded-lg text-xs font-medium border border-primary/10">
                      {currentSize.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </Layout>
  )
}

export default BySize