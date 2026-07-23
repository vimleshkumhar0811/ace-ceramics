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
      if (data?.sizes?.length) {
        setSelectedSize(data.sizes[0])
      }
      setLoading(false)
    }
    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
        </div>
      </Layout>
    )
  }

  if (!product) {
    return (
      <Layout>
        <Container className="py-20 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-4">Product Not Found</h2>
          <Link to="/products">
            <Button>Back to Products</Button>
          </Link>
        </Container>
      </Layout>
    )
  }

  return (
    <Layout
      seo={{
        title: `${product.name} - Premium Tiles`,
        description: product.description,
        ogImage: product.image
      }}
    >
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <Container>
          <Link to="/products" className="inline-flex items-center text-primary hover:underline">
            <ArrowLeft size={16} className="mr-2" />
            Back to Products
          </Link>
        </Container>
      </div>

      {/* Product Details */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl font-bold text-secondary mb-4">{product.name}</h1>
              <p className="text-gray-600 text-lg mb-8">{product.description}</p>

              {/* Sizes */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-secondary mb-4">Available Sizes</h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-lg font-medium transition-all ${
                        selectedSize === size
                          ? 'bg-primary text-white shadow-lg'
                          : 'bg-gray-100 text-secondary hover:bg-gray-200'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-secondary mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <Check className="text-primary mr-3" size={20} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="flex-1">
                  <Button size="lg" className="w-full">
                    Request Quote
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="flex items-center justify-center">
                  <Share2 size={20} className="mr-2" />
                  Share
                </Button>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Specifications */}
      <Section bgColor="gray">
        <Container>
          <h2 className="text-3xl font-bold text-secondary mb-8">Technical Specifications</h2>
          <div className="bg-white rounded-2xl p-8 card-shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm mb-1">Material</p>
                <p className="font-semibold text-secondary">Premium Ceramic/Porcelain</p>
              </div>
              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm mb-1">Finish</p>
                <p className="font-semibold text-secondary">Glossy/Matte</p>
              </div>
              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm mb-1">Water Absorption</p>
                <p className="font-semibold text-secondary">&lt; 0.5%</p>
              </div>
              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm mb-1">Breaking Strength</p>
                <p className="font-semibold text-secondary">&gt; 1300 N</p>
              </div>
              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm mb-1">Surface Quality</p>
                <p className="font-semibold text-secondary">First Grade</p>
              </div>
              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm mb-1">Application</p>
                <p className="font-semibold text-secondary">Floor/Wall</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default ProductDetail