import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container, SectionHeader } from '../../components/common/Section'
import { FileText, Database, Ruler, Droplet, ShieldCheck } from 'lucide-react'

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
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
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

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specs.map((spec, index) => (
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
                  <spec.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{spec.title}</h3>
                <ul className="space-y-3">
                  {spec.items.map((item, i) => (
                    <li key={i} className="flex items-start text-gray-300 text-sm">
                      <svg className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      <Section bgColor="card">
        <Container>
          <SectionHeader title="Tile Performance Testing" subtitle="Our rigorous quality control process" />
          <div className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 card-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Quality Control Process</h3>
                <p className="text-gray-400 mb-6">
                  We follow a rigorous quality control process at every stage of production to ensure our tiles meet the highest international standards.
                </p>
                <ul className="space-y-4">
                  {['Raw material inspection', 'Production process monitoring', 'Final product testing', 'Third-party certification'].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-300">
                      <ShieldCheck className="w-5 h-5 text-primary mt-1 mr-3 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Testing Standards</h3>
                <p className="text-gray-400 mb-6">
                  Our tiles are tested according to international standards to ensure they meet performance requirements.
                </p>
                <div className="bg-[#0f172a] rounded-xl p-6 border border-white/5 space-y-4">
                  {[
                    { std: 'EN 14411:2016', desc: 'Ceramic tiles - Definitions, classification, characteristics and marking' },
                    { std: 'ISO 10545-3:2018', desc: 'Determination of water absorption, apparent porosity, apparent relative density' },
                    { std: 'ISO 10545-4:2018', desc: 'Determination of modulus of rupture and breaking strength' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 border border-primary/30">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">{item.std}</h4>
                        <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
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