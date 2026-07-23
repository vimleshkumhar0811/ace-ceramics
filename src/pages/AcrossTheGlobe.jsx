import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import { Globe, MapPin } from 'lucide-react'

const AcrossTheGlobe = () => {
  const countries = [
    'USA', 'Canada', 'UK', 'UAE', 'Saudi Arabia', 'Qatar', 'Kuwait',
    'Oman', 'Bahrain', 'Australia', 'Germany', 'France', 'Italy',
    'Spain', 'Netherlands', 'Kenya', 'Tanzania', 'South Africa'
  ]

  return (
    <Layout seo={{ title: 'Across The Globe - Premium Tiles', description: 'Our global presence and export network' }}>
      <section className="relative py-32 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920" alt="World Map" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Globe className="w-20 h-20 text-primary mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Across The <span className="text-primary">Globe</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Exporting premium quality glazed vitrified tiles to every corner of the world
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-secondary mb-6">Global Reach, Local Quality</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                At Premium Tiles, we are proud to supply top quality glazed vitrified tiles worldwide. 
                Our wide range of products meets the needs of customers globally.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our strong supply and logistics expertise enables us to efficiently and reliably 
                export tiles to international markets with consistent quality.
              </p>
            </div>
            <div className="bg-primary/10 p-8 rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">50+</p>
                  <p className="text-gray-600">Countries Served</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">1000+</p>
                  <p className="text-gray-600">Global Clients</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">15+</p>
                  <p className="text-gray-600">Years Exporting</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">24/7</p>
                  <p className="text-gray-600">Support</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-secondary mb-8 text-center">Countries We Serve</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {countries.map((country, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-2 bg-white px-6 py-3 rounded-full card-shadow"
                >
                  <MapPin className="text-primary" size={16} />
                  <span className="font-semibold text-secondary">{country}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default AcrossTheGlobe