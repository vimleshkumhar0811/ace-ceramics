import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container, SectionHeader } from '../../components/common/Section'
import { FileText, Database, Ruler, Droplet } from 'lucide-react'

const TechnicalSpecs = () => {
  const specs = [
    {
      icon: Ruler,
      title: 'Physical Properties',
      items: [
        'Water Absorption: < 0.5%',
        'Breaking Strength: > 1300 N',
        'Modulus of Rupture: > 35 N/mm²',
        'Surface Hardness: 6-7 Mohs',
        'Wear Resistance: Class 4'
      ]
    },
    {
      icon: Droplet,
      title: 'Performance Standards',
      items: [
        'Anti-Slip: R10/R11',
        'Stain Resistance: Excellent',
        'Chemical Resistance: High',
        'Frost Resistance: Suitable for outdoor use',
        'UV Resistance: Color stable'
      ]
    },
    {
      icon: Database,
      title: 'Technical Data',
      items: [
        'Thickness: 6-15 mm',
        'Size Tolerance: ±0.5 mm',
        'Surface Flatness: ≤ 0.5 mm',
        'Edge Straightness: ≤ 0.5 mm',
        'Color Consistency: Grade A'
      ]
    },
    {
      icon: FileText,
      title: 'Testing Standards',
      items: [
        'EN 14411:2016',
        'ISO 10545-3:2018',
        'ISO 10545-4:2018',
        'ISO 10545-6:2018',
        'ASTM C1024-20'
      ]
    }
  ]

  return (
    <Layout seo={{ title: 'Technical Specifications - Premium Tiles', description: 'Detailed technical specifications of our tiles' }}>
      <section className="relative py-32 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Technical" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Technical <span className="text-primary">Specifications</span>
            </h1>
            <p className="text-xl text-gray-300">
              Detailed technical information about our premium tile products
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specs.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl card-shadow"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <spec.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-4">{spec.title}</h3>
                <ul className="space-y-3">
                  {spec.items.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      <Section bgColor="gray">
        <Container>
          <SectionHeader title="Tile Performance Testing" subtitle="Our quality control process" />
          <div className="bg-white rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">Quality Control Process</h3>
                <p className="text-gray-600 mb-4">
                  We follow a rigorous quality control process at every stage of production to ensure our tiles meet the highest standards.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Raw material inspection</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Production process monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Final product testing</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Third-party certification</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">Testing Standards</h3>
                <p className="text-gray-600 mb-4">
                  Our tiles are tested according to international standards to ensure they meet performance requirements.
                </p>
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary">EN 14411:2016</h4>
                      <p className="text-gray-600">Ceramic tiles - Definitions, classification, characteristics and marking</p>
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary">ISO 10545-3:2018</h4>
                      <p className="text-gray-600">Determination of water absorption, apparent porosity, apparent relative density and bulk density</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary">ISO 10545-4:2018</h4>
                      <p className="text-gray-600">Determination of modulus of rupture and breaking strength</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default TechnicalSpecs