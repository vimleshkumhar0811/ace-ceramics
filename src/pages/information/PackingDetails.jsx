import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container, SectionHeader } from '../../components/common/Section'
import { Package, Truck, Box, CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'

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
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Packing" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Secure <span className="text-primary">Packing</span> Details
            </h1>
            <p className="text-xl text-gray-300">
              Our meticulous packing process ensures your tiles arrive in perfect condition
            </p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {packingSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-[#1e293b] p-6 rounded-2xl border border-white/5 card-shadow"
              >
                <div className="w-16 h-16 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center mb-4">
                  <step.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 card-shadow mb-16"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Packing Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <Box size={20} /> Standard Packing:
                </h4>
                <ul className="space-y-3">
                  {['500 x 500 mm: 12 tiles per carton', '600 x 600 mm: 8 tiles per carton', '800 x 1600 mm: 4 tiles per carton', '1200 x 1800 mm: 2 tiles per carton'].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-300">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <Package size={20} /> Custom Packing:
                </h4>
                <ul className="space-y-3">
                  {['Special packaging as per client requirements', 'Custom carton sizes available', 'Additional protective materials', 'Special labeling and documentation'].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-300">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Need Custom Packing?</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              We can provide customized packing solutions to meet your specific requirements. Contact us for details.
            </p>
            <Link to="/contact-us">
              <Button size="lg">
                Contact Us
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default PackingDetails