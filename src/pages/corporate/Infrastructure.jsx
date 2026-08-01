import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container } from '../../components/common/Section'
import bannerImage from '/src/assets/images/3.jpeg'
import bannerImage1 from '/src/assets/images/10.jpeg'
import bannerImage2 from '/src/assets/images/11.jpeg'
import bannerImage3 from '/src/assets/images/12.jpeg'
import bannerImage4 from '/src/assets/images/13.jpeg'


const Infrastructure = () => {
  const facilities = [
    { title: 'Automated Production', desc: 'State-of-the-art machinery with minimal human intervention', image: bannerImage1 },
    { title: 'Quality Control Lab', desc: 'Advanced testing equipment for every batch', image: bannerImage2 },
    { title: 'Warehousing', desc: '50,000 sq ft storage with modern inventory management', image: bannerImage3 },
    { title: 'R&D Center', desc: 'Dedicated team for innovative designs and techniques', image: bannerImage4 }
  ]

  return (
    <Layout seo={{ title: 'Infrastructure - Premium Tiles', description: 'Our state-of-the-art manufacturing facilities' }}>
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={bannerImage} alt="Infrastructure" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-6">Our <span className="text-primary">Infrastructure</span></h1>
            <p className="text-xl text-primary/70">World-class manufacturing facilities</p>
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
                className="group relative overflow-hidden rounded-2xl border border-primary/10 card-shadow bg-card"
              >
                <img src={facility.image} alt={facility.title} className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110" />
                {/* Using primary color with opacity for the overlay to strictly maintain the 2-color rule */}
                {/* <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" /> */}
                {/* <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{facility.title}</h3>
                  <p className="text-white/80">{facility.desc}</p>
                </div> */}
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default Infrastructure