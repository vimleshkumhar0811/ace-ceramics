import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import { Download, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'

const ECatalogue = () => {
  const catalogues = [
    {
      id: 1,
      title: '2024 Premium Collection',
      description: 'Our latest collection of premium ceramic and vitrified tiles',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600',
      file: '#'
    },
    {
      id: 2,
      title: 'Outdoor Tile Collection',
      description: 'Weather-resistant tiles for outdoor applications',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600',
      file: '#'
    },
    {
      id: 3,
      title: 'Commercial Projects Catalogue',
      description: 'Tiles for commercial spaces and high-traffic areas',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600',
      file: '#'
    }
  ]

  return (
    <Layout seo={{ title: 'E-Catalogue - Premium Tiles', description: 'Download our digital catalogues for tile collections' }}>
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Catalogue" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Digital <span className="text-primary">Catalogues</span>
            </h1>
            <p className="text-xl text-gray-300">Explore our latest tile collections in digital format</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Our Catalogues</p>
            <h2 className="text-4xl font-bold text-white">Download Our Collections</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {catalogues.map((catalogue, index) => (
              <motion.div
                key={catalogue.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-[#1e293b] rounded-2xl overflow-hidden border border-white/5 card-shadow group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={catalogue.image} alt={catalogue.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 -mt-8 relative z-10">
                    <h3 className="text-xl font-bold text-white mb-2">{catalogue.title}</h3>
                    <p className="text-gray-400 text-sm">{catalogue.description}</p>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <a href={catalogue.file} download className="inline-flex items-center text-primary hover:text-primary-light font-medium transition-colors">
                    <Download size={18} className="mr-2" />
                    Download Catalogue
                    <ArrowRight size={18} className="ml-2" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 card-shadow mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Why Choose Our Digital Catalogues?</h3>
                <ul className="space-y-4">
                  {['High-resolution images of all products', 'Detailed specifications for each product', 'Easy to navigate with search functionality', 'Available in multiple languages'].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-300">
                      <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">How to Use Our Catalogues</h3>
                <ol className="list-decimal pl-6 space-y-4 text-gray-300">
                  <li>Download the catalogue that matches your needs</li>
                  <li>Browse through the collection using the navigation menu</li>
                  <li>Find your preferred tile by size, surface, or application</li>
                  <li>Note down the product codes for your inquiry</li>
                  <li>Contact us for samples, pricing, and ordering information</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Need Help Finding the Right Tiles?</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Our team of experts is ready to assist you with your tile selection. Contact us for personalized recommendations.</p>
            <Link to="/contact-us">
              <Button size="lg">Get Personalized Help <ArrowRight size={18} className="ml-2" /></Button>
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default ECatalogue