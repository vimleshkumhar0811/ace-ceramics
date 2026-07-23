import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container, SectionHeader } from '../../components/common/Section'

const Certificate = () => {
  const certificates = [
    { 
      id: 1,
      title: 'ISO 9001:2015',
      description: 'Quality Management System',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600'
    },
    { 
      id: 2,
      title: 'ISO 14001:2015',
      description: 'Environmental Management System',
      image: 'https://images.unsplash.com/photo-1581858726768-7589a397595c?w=600'
    },
    { 
      id: 3,
      title: 'CE Certification',
      description: 'Conformity with European Standards',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600'
    },
    { 
      id: 4,
      title: 'Green Building Certification',
      description: 'Sustainable Manufacturing Practices',
      image: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=600'
    }
  ]

  return (
    <Layout seo={{ title: 'Certificates - Premium Tiles', description: 'Our quality certifications and standards' }}>
      <section className="relative py-32 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920" alt="Certificates" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Quality <span className="text-primary">Certifications</span>
            </h1>
            <p className="text-xl text-gray-300">
              Our commitment to quality and excellence is verified through internationally recognized certifications
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden card-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-secondary mb-2">{cert.title}</h3>
                  <p className="text-gray-600">{cert.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default Certificate