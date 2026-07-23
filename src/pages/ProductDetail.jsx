import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Check, Share2 } from 'lucide-react'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import Button from '../components/common/Button'
import { api } from '../services/api'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedSize, setSelectedSize] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      const data = await api.getProductById(id)
      setProduct(data)
      if (data?.sizes?.length) setSelectedSize(data.sizes[0])
      setLoading(false)
    }
    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
        </div>
      </Layout>
    )
  }

  if (!product) {
    return (
      <Layout>
        <Container className="py-20 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Product Not Found</h2>
          <Link to="/products"><Button>Back to Products</Button></Link>
        </Container>
      </Layout>
    )
  }

  return (
    <Layout seo={{ title: `${product.name} - Premium Tiles`, description: product.description, ogImage: product.image }}>
      <div className="bg-[#1e293b] border-b border-white/5 py-4">
        <Container>
          <Link to="/products" className="inline-flex items-center text-primary hover:text-primary-light transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Back to Products
          </Link>
        </Container>
      </div>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="relative">
              <img src={product.image} alt={product.name} className="w-full rounded-2xl shadow-2xl border border-white/10" />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block px-4 py-2 bg-primary/20 text-primary-light border border-primary/30 rounded-full text-sm font-semibold mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">{product.description}</p>

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white mb-4">Available Sizes</h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-xl font-medium transition-all border ${
                        selectedSize === size
                          ? 'bg-primary text-white border-primary shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                          : 'bg-[#1e293b] text-gray-300 border-white/10 hover:border-primary/50 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <Check className="text-primary mr-3 flex-shrink-0" size={20} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact-us" className="flex-1">
                  <Button size="lg" className="w-full">Request Quote</Button>
                </Link>
                <Button variant="outline" size="lg" className="flex items-center justify-center border-white/10 hover:bg-white/5 text-gray-300">
                  <Share2 size={20} className="mr-2" /> Share
                </Button>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      <Section bgColor="card">
        <Container>
          <h2 className="text-3xl font-bold text-white mb-8">Technical Specifications</h2>
          <div className="bg-[#0f172a] rounded-2xl p-8 border border-white/5 card-shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: 'Material', value: 'Premium Ceramic/Porcelain' },
                { label: 'Finish', value: 'Glossy/Matte' },
                { label: 'Water Absorption', value: '< 0.5%' },
                { label: 'Breaking Strength', value: '> 1300 N' },
                { label: 'Surface Quality', value: 'First Grade' },
                { label: 'Application', value: 'Floor/Wall' }
              ].map((spec, i) => (
                <div key={i} className="border-b border-white/5 pb-4">
                  <p className="text-gray-500 text-sm mb-1">{spec.label}</p>
                  <p className="font-semibold text-white">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default ProductDetail