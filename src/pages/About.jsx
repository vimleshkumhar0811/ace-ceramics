import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { CheckCircle, Award, Globe, Users, Factory, TrendingUp } from 'lucide-react'
import bannerImage from '/src/assets/images/3.jpeg'
import bannerImage1 from '/src/assets/images/4.jpeg'
import bannerImage2 from '/src/assets/images/6.jpeg'
import bannerImage3 from '/src/assets/images/15.jpeg'

const About = () => {
  const values = [
    { icon: Award, title: 'Quality Excellence', desc: 'ISO certified products meeting international standards' },
    { icon: Globe, title: 'Global Export', desc: 'Serving 50+ countries worldwide' },
    { icon: Users, title: 'Customer Focus', desc: 'Dedicated support from inquiry to delivery' },
    { icon: CheckCircle, title: 'Innovation', desc: 'Continuous R&D for latest designs' }
  ]

  const coreValues = [
    'Quality Excellence', 'Customer Satisfaction', 'Innovation',
    'Sustainability', 'Integrity', 'Continuous Improvement'
  ]

  // const stats = [
  //   { label: 'Years of Experience', value: '15+' },
  //   { label: 'Products Range', value: '500+' },
  //   { label: 'Countries Served', value: '50+' },
  //   { label: 'Happy Clients', value: '1000+' }
  // ]

  return (
    <Layout seo={{ title: 'About Us - Ace Ceramics', description: 'Learn about our 15+ years of excellence in ceramic and porcelain tile manufacturing.' }}>
      {/* Hero Section */}
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={bannerImage} alt="About Us" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-6">About <span className="text-primary">Ace Ceramics</span></h1>
            <p className="text-xl text-primary/70">Crafting excellence in every tile since 2009</p>
          </motion.div>
        </Container>
      </section>

      {/* Company Overview */}
      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl font-bold text-main mb-6">Welcome to Ace Ceramics</h2>
              <p className="text-primary/70 mb-4 leading-relaxed">
                Ace Ceramics is one of the most trusted and reputed tile manufacturers and exporters in India. We have set a benchmark in the ceramic industry with our innovative, high-quality products and high-tech production facilities.
              </p>
              <p className="text-primary/70 mb-4 leading-relaxed">
                At Ace Ceramics, we believe in developing our own brand ideology centered around quality. Our highly automated production facility enables us to deliver the best innovative glazed vitrified tiles with large-scale infrastructure capabilities and high production volumes.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src={bannerImage3} alt="Factory" className="rounded-2xl shadow-xl border border-primary/10" />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Stats Section */}
      {/* <Section bgColor="card">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="text-center">
                <p className="text-5xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-primary/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section> */}

      {/* Leading the Way Section */}
      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl font-bold text-main mb-6">Leading the Way in Tile Manufacturing</h2>
              <p className="text-primary/70 mb-4 leading-relaxed">
                Ace Ceramics is a leading manufacturer and exporter of high-quality ceramic, porcelain, and floor tiles. With over 15 years of industry experience, we have established ourselves as a trusted name in the global tiles market.
              </p>
              <p className="text-primary/70 mb-4 leading-relaxed">
                Our state-of-the-art manufacturing facility combines traditional craftsmanship with modern technology to produce tiles that meet international quality standards. We export to over 50 countries worldwide, serving both residential and commercial projects.
              </p>
              <p className="text-primary/70 leading-relaxed">
                Our commitment to quality, innovation, and customer satisfaction has made us a preferred choice for architects, builders, and homeowners alike.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
              <img src={bannerImage1} alt="Manufacturing" className="rounded-2xl shadow-lg border border-primary/10" />
              <img src={bannerImage2} alt="Quality Control" className="rounded-2xl shadow-lg border border-primary/10 mt-8" />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Core Values with Icons */}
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

      {/* Additional Core Values List */}
      <Section bgColor="main">
        <Container>
          <SectionHeader title="What Drives Us" subtitle="The principles that guide everything we do" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: index * 0.1 }} whileHover={{ y: -5 }} className="flex items-center space-x-3 bg-card p-6 rounded-xl border border-primary/10 card-shadow">
                <CheckCircle className="text-primary flex-shrink-0" size={24} />
                <span className="text-lg font-semibold text-main">{value}</span>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Mission & Vision */}
      <Section bgColor="card">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-primary" size={32} />
                <h3 className="text-3xl font-bold text-main">Our Mission</h3>
              </div>
              <p className="text-primary/80 leading-relaxed">To provide exceptional quality tiles that enhance living spaces while maintaining sustainable manufacturing practices and exceeding customer expectations through innovation and dedication.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card border border-primary/10 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="text-primary" size={32} />
                <h3 className="text-3xl font-bold text-main">Our Vision</h3>
              </div>
              <p className="text-primary/80 leading-relaxed">To be the global leader in tile manufacturing, recognized for our commitment to quality, innovation, and sustainability, while setting new standards in the ceramic and porcelain tile industry.</p>
            </motion.div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default About