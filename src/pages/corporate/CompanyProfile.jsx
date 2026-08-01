import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container, SectionHeader } from '../../components/common/Section'
import { CheckCircle, Award, Globe, Users } from 'lucide-react'
import bannerImage from '/src/assets/images/3.jpeg'
import bannerImage1 from '/src/assets/images/15.jpeg'

const CompanyProfile = () => {
  const values = [
    { icon: Award, title: 'Quality Excellence', desc: 'ISO certified products meeting international standards' },
    { icon: Globe, title: 'Global Export', desc: 'Serving 50+ countries worldwide' },
    { icon: Users, title: 'Customer Focus', desc: 'Dedicated support from inquiry to delivery' },
    { icon: CheckCircle, title: 'Innovation', desc: 'Continuous R&D for latest designs' }
  ]

  return (
    <Layout seo={{ title: 'Company Profile - Premium Tiles', description: 'Learn about our 15+ years of excellence in tile manufacturing' }}>
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={bannerImage} alt="Company" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-6">Company <span className="text-primary">Profile</span></h1>
            <p className="text-xl text-primary/70">Building excellence since 2009</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl font-bold text-main mb-6">Welcome to Premium Tiles</h2>
              <p className="text-primary/70 mb-4 leading-relaxed">
                Premium Tiles is one of the most trusted and reputed tile manufacturers and exporters in India. We have set a benchmark in the ceramic industry with our innovative, high-quality products and high-tech production facilities.
              </p>
              <p className="text-primary/70 mb-4 leading-relaxed">
                At Premium Tiles, we believe in developing our own brand ideology centered around quality. Our highly automated production facility enables us to deliver the best innovative glazed vitrified tiles with large-scale infrastructure capabilities and high production volumes.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src={bannerImage1} alt="Factory" className="rounded-2xl shadow-xl border border-primary/10" />
            </motion.div>
          </div>
        </Container>
      </Section>

      <Section bgColor="card">
        <Container>
          <SectionHeader title="Our Core Values" subtitle="The principles that guide everything we do" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card p-6 rounded-xl border border-primary/10 card-shadow text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
                  <value.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-lg font-bold text-main mb-2">{value.title}</h3>
                <p className="text-primary/70 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default CompanyProfile