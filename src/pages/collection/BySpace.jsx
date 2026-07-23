import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container } from '../../components/common/Section'

const BySpace = () => {
  const { space } = useParams()
  
  const spaces = {
    bathroom: { name: 'Bathroom', icon: '', desc: 'Water-resistant tiles for modern bathrooms' },
    bedroom: { name: 'Bedroom', icon: '🛏️', desc: 'Comfortable and elegant bedroom flooring' },
    'living-room': { name: 'Living Room', icon: '️', desc: 'Stunning tiles for your living spaces' },
    commercial: { name: 'Commercial', icon: '🏢', desc: 'Durable tiles for commercial spaces' },
    outdoor: { name: 'Outdoor', icon: '🌳', desc: 'Weather-resistant outdoor tiles' }
  }

  const currentSpace = spaces[space] || { name: 'Space', icon: '🏠', desc: '' }

  return (
    <Layout seo={{ title: `${currentSpace.name} Tiles - Premium Tiles` }}>
      <section className="relative py-24 bg-gradient-to-br from-primary to-primary-dark">
        <Container className="text-center">
          <span className="text-6xl mb-4 block">{currentSpace.icon}</span>
          <h1 className="text-5xl font-bold text-white mb-4">{currentSpace.name} Tiles</h1>
          <p className="text-white/90 text-xl">{currentSpace.desc}</p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4">
                  <img
                    src={`https://images.unsplash.com/photo-${1600585154340 + item}-be6161a56a0c?w=600`}
                    alt={`${currentSpace.name} ${item}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-secondary text-center">Design {item}</h3>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default BySpace