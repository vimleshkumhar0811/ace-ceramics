import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

const BySurface = () => {
  const { surface } = useParams()
  
  // All available surfaces matching LV Granito reference
  const surfaces = {
    glossy: { name: 'Glossy', desc: 'High-shine finish that reflects light beautifully, perfect for modern interiors' },
    matt: { name: 'Matt', desc: 'Non-reflective, smooth finish offering a contemporary and sophisticated look' },
    endless: { name: 'Endless', desc: 'Seamless pattern continuity across tiles for a unified, expansive appearance' },
    colorica: { name: 'Colorica', desc: 'Vibrant, rich color depth with exceptional clarity and consistency' },
    authentic: { name: 'Authentic', desc: 'Natural texture replication that mimics real stone and wood surfaces' },
    hg: { name: 'HG (High Gloss)', desc: 'Ultra-high gloss finish for maximum light reflection and luxury appeal' },
    carving: { name: 'Carving', desc: 'Textured surface with intricate carved patterns for tactile elegance' },
    metallic: { name: 'Metallic', desc: 'Shimmering metallic accents that add depth and modern industrial charm' },
    'r-10-r-11': { name: 'R-10 & R-11', desc: 'Anti-slip rated surfaces ideal for wet areas and outdoor applications' },
    porsh: { name: 'Porsh', desc: 'Premium porcelain finish with exceptional durability and stain resistance' },
    ghr: { name: 'GHR', desc: 'Glazed High Resolution surface with ultra-detailed digital printing' },
    laminate: { name: 'Laminate', desc: 'Wood-look finish with the durability of ceramic and warmth of timber' },
    punch: { name: 'Punch', desc: 'Textured punch-finish surface for unique visual and tactile character' },
    marble: { name: 'Marble', desc: 'Authentic marble veining and luster replicated in premium ceramic' }
  }

  const currentSurface = surfaces[surface] || { name: 'Surface Finish', desc: 'Explore our premium tile surface finishes' }

  // Mock products for demo - in production these come from Supabase/API
  const products = Array.from({ length: 6 }, (_, i) => ({
    id: `${surface}-${i + 1}`,
    name: `${currentSurface.name} Design ${i + 1}`,
    image: `https://images.unsplash.com/photo-${1600585154340 + i}-be6161a56a0c?w=600`,
    surface: currentSurface.name,
    sizes: ['600x600 mm', '600x1200 mm', '800x1600 mm']
  }))

  return (
    <Layout 
      seo={{ 
        title: `${currentSurface.name} Tiles - Premium Tiles`, 
        description: `Explore our ${currentSurface.name} tile collection. ${currentSurface.desc}` 
      }}
    >
      {/* Hero Section */}
      <section className="relative py-32 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920" 
            alt={`${currentSurface.name} Tiles`} 
            className="w-full h-full object-cover"
          />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full mb-6">
              <Sparkles className="text-primary-light" size={18} />
              <span className="text-primary-light font-semibold text-sm uppercase tracking-wider">
                Surface Collection
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {currentSurface.name} <span className="text-primary">Tiles</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {currentSurface.desc}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Products Grid */}
      <Section>
        <Container>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-secondary">
                {currentSurface.name} Collection
              </h2>
              <p className="text-gray-500 mt-1">{products.length} designs available</p>
            </div>
            <Link to="/products">
              <Button variant="outline" size="sm">
                View All Surfaces
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-2xl overflow-hidden card-shadow cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <Link 
                      to={`/products/${product.id}`}
                      className="block w-full bg-white text-secondary py-3 px-4 rounded-lg font-semibold text-center hover:bg-primary hover:text-white transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    {product.surface}
                  </span>
                  <h3 className="text-xl font-bold text-secondary mt-2 mb-3 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size, idx) => (
                      <span 
                        key={idx} 
                        className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Surface Info / CTA Section */}
      <Section bgColor="gray">
        <Container>
          <div className="bg-white rounded-2xl p-8 md:p-12 card-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-secondary mb-4">
                  Why Choose {currentSurface.name} Tiles?
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Our {currentSurface.name.toLowerCase()} tiles are manufactured using advanced digital 
                  printing and glazing technology to ensure consistent quality, vibrant color, and 
                  long-lasting durability. Each tile undergoes rigorous quality control to meet 
                  international standards.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Premium grade raw materials',
                    'Advanced digital printing technology',
                    'Consistent color and texture across batches',
                    'Suitable for residential and commercial use',
                    'Easy maintenance and cleaning'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 text-primary mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact-us">
                    <Button size="lg">Request Samples</Button>
                  </Link>
                  <Link to="/e-catalogue">
                    <Button variant="outline" size="lg">Download Catalogue</Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800" 
                  alt={`${currentSurface.name} Tile Detail`}
                  className="rounded-2xl shadow-xl w-full"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-lg hidden md:block">
                  <p className="text-3xl font-bold">14+</p>
                  <p className="text-white/80 text-sm">Surface Finishes Available</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default BySurface