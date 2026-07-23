import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container } from '../../components/common/Section'

const Infrastructure = () => {
  const facilities = [
    { title: 'Automated Production', desc: 'State-of-the-art machinery with minimal human intervention', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800' },
    { title: 'Quality Control Lab', desc: 'Advanced testing equipment for every batch', image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800' },
    { title: 'Warehousing', desc: '50,000 sq ft storage with modern inventory management', image: 'https://images.unsplash.com/photo-1553413077-190dd30db874?w=800' },
    { title: 'R&D Center', desc: 'Dedicated team for innovative designs and techniques', image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800' }
  ]

  return (
    <Layout seo={{ title: 'Infrastructure - Premium Tiles', description: 'Our state-of-the-art manufacturing facilities' }}>
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1565043666747-69f6646db928?w=1920" alt="Infrastructure" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Our <span className="text-primary">Infrastructure</span></h1>
            <p className="text-xl text-gray-300">World-class manufacturing facilities</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 card-shadow bg-[#1e293b]"
              >
                <img src={facility.image} alt={facility.title} className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{facility.title}</h3>
                  <p className="text-gray-300">{facility.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default Infrastructure