import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { BookOpen, Download, ArrowRight } from 'lucide-react'

const ECatalogue = () => {
  const catalogues = [
    {
      id: 1,
      title: '2024 Premium Collection',
      description: 'Our latest collection of premium ceramic and vitrified tiles',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600',
      file: 'https://example.com/catalouge-2024.pdf'
    },
    {
      id: 2,
      title: 'Outdoor Tile Collection',
      description: 'Weather-resistant tiles for outdoor applications',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600',
      file: 'https://example.com/outdoor-catalogue.pdf'
    },
    {
      id: 3,
      title: 'Commercial Projects Catalogue',
      description: 'Tiles for commercial spaces and high-traffic areas',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600',
      file: 'https://example.com/commercial-catalogue.pdf'
    }
  ]

  return (
    <Layout seo={{ title: 'E-Catalogue - Premium Tiles', description: 'Download our digital catalogues for tile collections' }}>
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Catalogue" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Digital <span className="text-white/80">Catalogues</span>
            </h1>
            <p className="text-xl text-white/90">
              Explore our latest tile collections in digital format
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Our Catalogues
            </p>
            <h2 className="text-4xl font-bold text-secondary">
              Download Our Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {catalogues.map((catalogue, index) => (
              <motion.div
                key={catalogue.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden card-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={catalogue.image} 
                    alt={catalogue.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white mb-2">{catalogue.title}</h3>
                    <p className="text-gray-300">{catalogue.description}</p>
                  </div>
                </div>
                <div className="p-6">
                  <a 
                    href={catalogue.file}
                    download
                    className="inline-flex items-center text-primary hover:text-primary-dark font-medium"
                  >
                    <Download size={18} className="mr-2" />
                    Download Catalogue
                    <ArrowRight size={18} className="ml-2" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">Why Choose Our Digital Catalogues?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">High-resolution images of all products</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Detailed specifications for each product</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Easy to navigate with search functionality</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Available in multiple languages</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">How to Use Our Catalogues</h3>
                <ol className="list-decimal pl-6 space-y-4">
                  <li className="flex items-start">
                    <span className="text-primary font-bold mr-2">1.</span>
                    <span className="text-gray-600">Download the catalogue that matches your needs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary font-bold mr-2">2.</span>
                    <span className="text-gray-600">Browse through the collection using the navigation menu</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary font-bold mr-2">3.</span>
                    <span className="text-gray-600">Find your preferred tile by size, surface, or application</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary font-bold mr-2">4.</span>
                    <span className="text-gray-600">Note down the product codes for your inquiry</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary font-bold mr-2">5.</span>
                    <span className="text-gray-600">Contact us for samples, pricing, and ordering information</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-secondary mb-4">Need Help Finding the Right Tiles?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our team of experts is ready to assist you with your tile selection. Contact us for personalized recommendations.
            </p>
            <a 
              href="/contact-us" 
              className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              Get Personalized Help
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default ECatalogue