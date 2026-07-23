import { useParams, Link } from 'react-router-dom'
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

  const products = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    name: `Design ${i + 1}`,
    image: `https://images.unsplash.com/photo-${1600585154340 + i}-be6161a56a0c?w=600`,
    size: currentSize.name
  }))

  return (
    <Layout seo={{ title: `${currentSize.name} - Premium Tiles`, description: `Explore our ${currentSize.name} tile collection` }}>
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920" alt="Background" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">{currentSize.name}</h1>
            <p className="text-xl text-gray-300">{currentSize.products} Designs Available</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-[#1e293b] rounded-2xl overflow-hidden border border-white/5 card-shadow"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute bottom-4 left-4 right-4"
                  >
                    <Link to={`/products/${product.id}`} className="block w-full bg-primary text-white py-3 px-4 rounded-xl font-semibold text-center hover:bg-primary-dark transition-colors shadow-lg">
                      View Details
                    </Link>
                  </motion.div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                  <span className="inline-block px-3 py-1 bg-[#334155] text-gray-300 rounded-lg text-xs font-medium border border-white/5">
                    {product.size}
                  </span>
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