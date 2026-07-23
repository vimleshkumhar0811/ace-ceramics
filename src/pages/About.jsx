import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { CheckCircle } from 'lucide-react'

const About = () => {
  const values = [
    'Quality Excellence',
    'Customer Satisfaction',
    'Innovation',
    'Sustainability',
    'Integrity',
    'Continuous Improvement'
  ]

  const stats = [
    { label: 'Years of Experience', value: '15+' },
    { label: 'Products Range', value: '500+' },
    { label: 'Countries Served', value: '50+' },
    { label: 'Happy Clients', value: '1000+' }
  ]

  return (
    <Layout
      seo={{
        title: 'About Us - Premium Tiles Manufacturer',
        description: 'Learn about our 15+ years of excellence in ceramic and porcelain tile manufacturing. Quality, innovation, and customer satisfaction are our core values.'
      }}
    >
      {/* Hero Section */}
      <section className="relative py-32 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920"
            alt="About Us"
            className="w-full h-full object-cover"
          />
        </div>
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-primary">Premium Tiles</span>
            </h1>
            <p className="text-xl text-gray-300">
              Crafting excellence in every tile since 2009
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Company Overview */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-secondary mb-6">
                Leading the Way in Tile Manufacturing
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Premium Tiles Co. is a leading manufacturer and exporter of high-quality ceramic, 
                porcelain, and floor tiles. With over 15 years of industry experience, we have 
                established ourselves as a trusted name in the global tiles market.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our state-of-the-art manufacturing facility combines traditional craftsmanship 
                with modern technology to produce tiles that meet international quality standards. 
                We export to over 50 countries worldwide, serving both residential and commercial projects.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our commitment to quality, innovation, and customer satisfaction has made us 
                a preferred choice for architects, builders, and homeowners alike.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600"
                alt="Manufacturing"
                className="rounded-2xl shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600"
                alt="Quality Control"
                className="rounded-2xl shadow-lg mt-8"
              />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Stats Section */}
      <Section bgColor="primary">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Our Values */}
      <Section bgColor="gray">
        <Container>
          <SectionHeader
            title="Our Core Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3 bg-white p-6 rounded-xl card-shadow"
              >
                <CheckCircle className="text-primary" size={24} />
                <span className="text-lg font-semibold text-secondary">{value}</span>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Mission & Vision */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-2xl text-white"
            >
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-white/90 leading-relaxed">
                To provide exceptional quality tiles that enhance living spaces while maintaining 
                sustainable manufacturing practices and exceeding customer expectations through 
                innovation and dedication.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-secondary to-slate-800 p-8 rounded-2xl text-white"
            >
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-white/90 leading-relaxed">
                To be the global leader in tile manufacturing, recognized for our commitment to 
                quality, innovation, and sustainability, while setting new standards in the 
                ceramic and porcelain tile industry.
              </p>
            </motion.div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default About