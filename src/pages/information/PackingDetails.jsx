import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container, SectionHeader } from '../../components/common/Section'
import { Package, Truck, Box, CheckCircle } from 'lucide-react'

const PackingDetails = () => {
  const packingSteps = [
    {
      icon: Package,
      title: 'Special Packaging',
      description: 'Tiles are carefully packed in special cartons with protective layers to prevent damage during transit'
    },
    {
      icon: Box,
      title: 'Stacking Method',
      description: 'Tiles are stacked in a specific pattern to maximize space and ensure stability during transportation'
    },
    {
      icon: Truck,
      title: 'Logistics',
      description: 'We work with trusted logistics partners to ensure timely delivery to your location'
    },
    {
      icon: CheckCircle,
      title: 'Quality Check',
      description: 'Each shipment undergoes a final quality check before dispatch to ensure all tiles meet our standards'
    }
  ]

  return (
    <Layout seo={{ title: 'Packing Details - Premium Tiles', description: 'Our secure packing and shipping procedures' }}>
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Packing" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Secure <span className="text-white/80">Packing</span> Details
            </h1>
            <p className="text-xl text-white/90">
              Our meticulous packing process ensures your tiles arrive in perfect condition
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {packingSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl card-shadow"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <step.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-primary/10 rounded-2xl p-8 mb-16">
            <h3 className="text-2xl font-bold text-secondary mb-4">Packing Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-secondary mb-2">Standard Packing:</h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li>500 x 500 mm: 12 tiles per carton</li>
                  <li>600 x 600 mm: 8 tiles per carton</li>
                  <li>800 x 1600 mm: 4 tiles per carton</li>
                  <li>1200 x 1800 mm: 2 tiles per carton</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-secondary mb-2">Custom Packing:</h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li>Special packaging as per client requirements</li>
                  <li>Custom carton sizes available</li>
                  <li>Additional protective materials</li>
                  <li>Special labeling and documentation</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-secondary mb-4">Need Custom Packing?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We can provide customized packing solutions to meet your specific requirements. 
              Contact us for details.
            </p>
            <a 
              href="/contact-us" 
              className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              Contact Us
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

export default PackingDetails