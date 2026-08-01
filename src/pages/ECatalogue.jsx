import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import { Download, ArrowRight, FileText, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import bannerImage1 from '/src/assets/images/11.jpeg'
import bannerImage2 from '/src/assets/images/12.jpeg'

const ECatalogue = () => {
  const catalogues = [
    {
      id: 1,
      title: 'Ace Tiles Adhesive',
      description: 'Premium quality tile adhesive solutions for strong, durable, and long-lasting bonding.',
      image: bannerImage1, // Construction/adhesive related image
      file: '/Ace.pdf' // Must be placed in the 'public' folder
    },
    {
      id: 2,
      title: 'Ansa Tiles Adhesive Catalogue',
      description: 'Comprehensive range of Ansa tile adhesives designed for all your construction and renovation needs.',
      image: bannerImage2, // Construction related image
      file: '/Ansa.pdf' // Must be placed in the 'public' folder
    }
  ]

  return (
    <Layout seo={{ title: 'E-Catalogue - Premium Tiles', description: 'Download our digital catalogues for tile collections and adhesives' }}>
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Catalogue Background" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-6">
              Digital <span className="text-primary">Catalogues</span>
            </h1>
            <p className="text-xl text-primary/70">Explore and download our latest product catalogues and technical guides in PDF format.</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Our Resources</p>
            <h2 className="text-4xl font-bold text-main">Download Our Collections</h2>
          </div>

          {/* Catalogue Grid - 2 Columns for perfect spacing with only 2 items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
            {catalogues.map((catalogue, index) => (
              <motion.div
                key={catalogue.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-card rounded-2xl overflow-hidden border border-primary/10 card-shadow group flex flex-col"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={catalogue.image} alt={catalogue.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" /> */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="text-white" size={20} />
                      <span className="text-white/80 text-xs font-semibold uppercase tracking-wider">PDF Document</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">{catalogue.title}</h3>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-primary/70 text-sm mb-6 flex-grow">{catalogue.description}</p>
                  
                  <a 
                    href={catalogue.file} 
                    download 
                    className="inline-flex items-center justify-center gap-2 w-full bg-primary text-white py-3.5 px-6 rounded-xl font-semibold hover:bg-primary-dark transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-primary/20 group/btn"
                  >
                    <Download size={18} className="group-hover/btn:translate-y-0.5 transition-transform" />
                    Download Catalogue
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Info Section */}
          <div className="bg-card rounded-2xl p-8 md:p-12 border border-primary/10 card-shadow mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
              <div>
                <h3 className="text-2xl font-bold text-main mb-6">Why Choose Our Digital Catalogues?</h3>
                <ul className="space-y-4">
                  {[
                    'High-resolution images of all products',
                    'Detailed technical specifications for each product',
                    'Easy to navigate with clear categorization',
                    'Available for offline viewing and sharing'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-primary/80">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 mr-3 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-main mb-6">How to Use Our Catalogues</h3>
                <ol className="list-decimal pl-5 space-y-4 text-primary/80">
                  <li>Click the download button above to save the PDF to your device.</li>
                  <li>Open the file using any standard PDF reader (e.g., Adobe Acrobat).</li>
                  <li>Browse through the collection using the built-in navigation menu or thumbnails.</li>
                  <li>Note down the product codes and specifications for your inquiry.</li>
                  <li>Contact our sales team for samples, pricing, and ordering information.</li>
                </ol>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-main mb-4">Need Help Finding the Right Products?</h3>
            <p className="text-primary/70 mb-8">Our team of experts is ready to assist you with your selection. Contact us for personalized recommendations and bulk pricing.</p>
            <Link to="/contact-us">
              <Button size="lg">
                Get Personalized Help 
              
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default ECatalogue