import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container } from '../../components/common/Section'
import { ArrowRight } from 'lucide-react'

const BySpace = () => {
  const { space } = useParams()
  
  const spaces = {
    bathroom: { name: 'Bathroom', icon: '🚿', desc: 'Water-resistant tiles for modern bathrooms' },
    bedroom: { name: 'Bedroom', icon: '🛏️', desc: 'Comfortable and elegant bedroom flooring' },
    'living-room': { name: 'Living Room', icon: '🛋️', desc: 'Stunning tiles for your living spaces' },
    commercial: { name: 'Commercial', icon: '🏢', desc: 'Durable tiles for commercial spaces' },
    outdoor: { name: 'Outdoor', icon: '🌳', desc: 'Weather-resistant outdoor tiles' }
  }

  const currentSpace = spaces[space] || { name: 'Space', icon: '🏠', desc: 'Explore our premium spaces' }

  const products = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    name: `Design ${i + 1}`,
    image: `https://images.unsplash.com/photo-${1600585154340 + i}-be6161a56a0c?w=600`
  }))

  return (
    <Layout seo={{ title: `${currentSpace.name} Tiles - Premium Tiles` }}>
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920" alt="Background" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <span className="text-6xl mb-4 block">{currentSpace.icon}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">{currentSpace.name} Tiles</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">{currentSpace.desc}</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer border border-white/5 card-shadow bg-[#1e293b]"
              >
                <img
                  src={item.image}
                  alt={`${currentSpace.name} ${item.id}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">{item.name}</h3>
                    <Link
                      to={`/products/${item.id}`}
                      className="inline-flex items-center text-primary-light font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                    >
                      View Details
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default BySpace