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
  // Featured Catalogues (Keep existing picture format)
  const catalogues = [
    {
      id: 1,
      title: 'Ace Tiles Adhesive',
      description: 'Premium quality tile adhesive solutions for strong, durable, and long-lasting bonding.',
      image: bannerImage1,
      file: '/Ace.pdf' // Place in 'public' folder
    },
    {
      id: 2,
      title: 'Ansa Tiles Adhesive Catalogue',
      description: 'Comprehensive range of Ansa tile adhesives designed for all your construction and renovation needs.',
      image: bannerImage2,
      file: '/Ansa.pdf' // Place in 'public' folder
    }
  ]

  // Additional PDFs (Simple list format, no pictures)
  // Just update the 'title' and 'file' name to match your actual PDFs in the 'public' folder
  const additionalCatalogues = [
    { id: 3, title: 'PUNCH 16X16', file: '/punch.pdf' },
    { id: 4, title: 'PLAIN 16X16', file: '/plain.pdf' },
    { id: 5, title: 'ACE WALL', file: '/ace-wall.pdf' },
    { id: 6, title: 'ACE KITCHEN', file: '/ace-kitchen.pdf' },
    { id: 7, title: 'ACE ELEVATION', file: '/ace-elevation.pdf' },
    { id: 8, title: 'PUNCH 16X16 (New)', file: '/punch_16.pdf' },
    { id: 9, title: 'PLAIN 16X16 (New)', file: '/plain_16.pdf' },
    { id: 10, title: 'LT-DK 16X16', file: '/lt-dk_16.pdf' }
  ]

  // NEW: 16×16 Specific Catalogues Section
  const catalogues16x16 = [
    { id: 11, title: 'PUNCH 16×16 (New)', file: '/PUNCH_16X16_new.pdf' },
    { id: 12, title: 'PLAIN 16×16 (New)', file: '/PLAIN_16X16_new.pdf' },
    { id: 13, title: 'LT-DK 16×16 (New)', file: '/LT-DK_16X16_new.pdf' }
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
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Featured Resources</p>
            <h2 className="text-4xl font-bold text-main">Download Our Collections</h2>
          </div>

          {/* Featured Catalogue Grid - 2 Columns */}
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

          {/* Additional PDFs List - Simple format, no pictures */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-t border-primary/10 pt-12 mb-16"
          >
            <h3 className="text-2xl font-bold text-main mb-8 text-center">Additional Resources</h3>
            <div className="max-w-4xl mx-auto space-y-3">
              {additionalCatalogues.map((pdf, index) => (
                <motion.a
                  key={pdf.id}
                  href={pdf.file}
                  download
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 bg-card border border-primary/10 rounded-xl hover:border-primary/30 hover:bg-primary/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <FileText size={20} />
                    </div>
                    <span className="font-semibold text-main group-hover:text-primary transition-colors duration-300">
                      {pdf.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-medium text-sm">
                    <span className="hidden sm:inline">Download</span>
                    <Download size={18} className="group-hover:translate-y-0.5 transition-transform duration-300" />
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* NEW: 16×16 Catalogues Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-t border-primary/10 pt-12 mb-16"
          >
            <div className="text-center mb-8">
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Special Collection</p>
              <h3 className="text-3xl font-bold text-main">16×16 Catalogues</h3>
              <p className="text-primary/70 mt-2">Download our latest 16×16 tile collection catalogues</p>
            </div>
            <div className="max-w-4xl mx-auto space-y-3">
              {catalogues16x16.map((pdf, index) => (
                <motion.a
                  key={pdf.id}
                  href={pdf.file}
                  download
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-5 bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-xl hover:border-primary/40 hover:shadow-lg transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white group-hover:bg-primary-dark transition-colors duration-300 shadow-lg">
                      <FileText size={24} />
                    </div>
                    <div>
                      <span className="font-bold text-main text-lg group-hover:text-primary transition-colors duration-300">
                        {pdf.title}
                      </span>
                      <p className="text-xs text-primary/60 mt-0.5">PDF Document • 16×16 Collection</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline text-primary font-semibold text-sm">Download</span>
                    <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <Download size={20} />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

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
                  <li>Click the download button to save the PDF to your device.</li>
                  <li>Open the file using any standard PDF reader (e.g., Adobe Acrobat).</li>
                  <li>Browse through the collection using the built-in navigation menu.</li>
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
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default ECatalogue