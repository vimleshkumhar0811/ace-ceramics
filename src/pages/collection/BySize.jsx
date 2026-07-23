import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container } from '../../components/common/Section'

const BySize = () => {
  const { size } = useParams()
  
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

  // Mock products for demo
  const products = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    name: `Design ${i + 1}`,
    image: `https://images.unsplash.com/photo-${1600585154340 + i}-be6161a56a0c?w=600`,
    size: currentSize.name
  }))

  return (
    <Layout seo={{ title: `${currentSize.name} - Premium Tiles`, description: `Explore our ${currentSize.name} tile collection` }}>
      <section className="relative py-24 bg-secondary">
        <Container className="text-center">
          <h1 className="text-5xl font-bold text-white mb-4">{currentSize.name}</h1>
          <p className="text-gray-300">{currentSize.products} Designs Available</p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden card-shadow"
              >
                <div className="aspect-square overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-secondary">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.size}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default BySize