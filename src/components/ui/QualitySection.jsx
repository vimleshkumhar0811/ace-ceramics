import { motion } from 'framer-motion'
import { Droplet, Weight, Shield, FlaskConical, Snowflake, Ruler, CheckCircle, ClipboardCheck, Microscope, Users, Award } from 'lucide-react'
import testingImage from '/src/assets/images/machine.png' // Replace with your actual image
import { SectionHeader } from '../common/Section'

const QualitySection = () => {
  const qualityFeatures = [
    {
      icon: Droplet,
      title: 'Low Water Absorption',
      description: 'Ensures high density and low porosity for superior performance.'
    },
    {
      icon: Weight,
      title: 'High Breaking Strength',
      description: 'Engineered for strength and stability to withstand heavy loads.'
    },
    {
      icon: Shield,
      title: 'Scratch Resistant',
      description: 'Durable surfaces that resist scratches and everyday wear.'
    },
    {
      icon: FlaskConical,
      title: 'Chemical Resistant',
      description: 'Resistant to acids, alkalis and household chemicals for easy maintenance.'
    },
    {
      icon: Snowflake,
      title: 'Frost Resistant',
      description: 'Designed to perform in extreme weather and temperature conditions.'
    },
    {
      icon: Ruler,
      title: 'Dimensional Precision',
      description: 'Precisely engineered edges and size for perfect installation.'
    }
  ]

  const certifications = [
    { icon: 'ISO', label: 'ISO 9001:2015', sublabel: 'Quality Management' },
    { icon: 'CE', label: 'CE Certified', sublabel: 'European Standards' },
    { icon: 'BIS', label: 'BIS Certified', sublabel: 'Indian Standards' },
    { icon: 'SGS', label: 'SGS Tested', sublabel: 'Quality Assurance' }
  ]

  const qualityHighlights = [
    {
      icon: ClipboardCheck,
      title: 'Multiple Quality Checks',
      description: 'At every stage'
    },
    {
      icon: Microscope,
      title: 'Advanced Testing Lab',
      description: 'In-house facility'
    },
    {
      icon: CheckCircle,
      title: '100% Inspection',
      description: 'Before dispatch'
    },
    {
      icon: Users,
      title: 'Expert Workforce',
      description: 'Skilled & experienced'
    }
  ]

  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader title="Built Beyond Beauty" subtitle="Advanced technology and rigorous testing ensure that every Ace Ceramics tile delivers superior performance, durability and long-lasting value" />
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#00327b] text-sm font-semibold tracking-[0.25em] uppercase mb-3">
            Quality & Technology
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-[48px] font-bold text-[#00327b] mb-5 leading-tight">
            Built Beyond Beauty.
          </h2>
          <p className="text-[#00327b]/70 text-lg max-w-3xl mx-auto leading-relaxed">
            Advanced technology and rigorous testing ensure that every Ace Ceramics tile delivers superior performance, durability and long-lasting value.
          </p>
        </motion.div> */}

        {/* Quality Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-6 mb-16"
        >
          {qualityFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 text-center border border-[#00327b]/20 hover:shadow-lg hover:border-[#00327b]/40 transition-all duration-300 group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center group-hover:bg-[#00327b]/20 transition-colors duration-300">
                <feature.icon className="text-[#00327b]" size={28} />
              </div>
              <h3 className="text-base font-bold text-[#00327b] mb-2">{feature.title}</h3>
              <p className="text-xs text-[#00327b]/70 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Dark Banner with Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden mb-16 bg-[#00327b]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Content */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-white/90 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                TESTED. TRUSTED. CERTIFIED.
              </p>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                Every Tile Meets Global Standards.
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-8">
                Our tiles are tested and certified as per international standards to ensure quality, safety and reliability for global markets.
              </p>
              
              {/* Certification Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{cert.icon}</span>
                    </div>
                    <p className="text-white font-semibold text-xs mb-1">{cert.label}</p>
                    <p className="text-white/60 text-[10px]">{cert.sublabel}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-64 lg:h-auto">
              <img
                src={testingImage || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee15b?w=800'}
                alt="Tile Testing Machine"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#00327b] via-[#00327b]/20 to-transparent lg:bg-gradient-to-l" />
            </div>
          </div>
        </motion.div>

        {/* Bottom Quality Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 lg:p-12 border border-[#00327b]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            {/* Left Quote */}
            <div className="lg:col-span-2 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center flex-shrink-0">
                <Award className="text-[#00327b]" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#00327b] mb-2">
                  Quality is not an act, it is a habit.
                </h4>
                <p className="text-[#00327b]/70 text-sm">
                  We are committed to delivering tiles that stand the test of time.
                </p>
              </div>
            </div>

            {/* Right Highlights */}
            <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {qualityHighlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center">
                    <highlight.icon className="text-[#00327b]" size={22} />
                  </div>
                  <h5 className="text-sm font-semibold text-[#00327b] mb-1">{highlight.title}</h5>
                  <p className="text-xs text-[#00327b]/70">{highlight.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default QualitySection