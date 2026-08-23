import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Settings, ShieldCheck, Paintbrush, Gem, TrendingUp, Globe, MapPin, Users, Package, ArrowRight, UserPlus, FileText } from 'lucide-react'
import { SectionHeader } from '../common/Section'
import mapImage from '/src/assets/images/map.png'

const WhyAceSection = () => {
  const features = [
    {
      icon: Settings,
      title: 'Advanced Manufacturing',
      description: 'State-of-the-art technology and modern infrastructure ensure precision and efficiency at every stage.'
    },
    {
      icon: ShieldCheck,
      title: 'Strict Quality Control',
      description: 'Rigorous testing and inspection at every step ensure superior quality and complete reliability.'
    },
    {
      icon: Paintbrush,
      title: 'Design Innovation',
      description: 'Trendy designs, rich textures and multiple finishes crafted to inspire modern spaces.'
    },
    {
      icon: Gem,
      title: 'Consistent Quality',
      description: 'Uniform quality, perfect finishes and size accuracy in every batch, every time.'
    },
    {
      icon: TrendingUp,
      title: 'Large-Scale Production',
      description: 'High production capacity to meet bulk requirements with on-time delivery.'
    },
    {
      icon: Globe,
      title: 'Global Standards & Export Ready',
      description: 'International quality standards and export-ready packaging for global markets.'
    }
  ]

  const stats = [
    { icon: Globe, value: '30+', label: 'Countries Served' },
    { icon: MapPin, value: '4+', label: 'Continents Covered' },
    { icon: Users, value: '500+', label: 'Happy Partners' },
    { icon: Package, value: '1000+', label: 'Projects Completed' }
  ]

  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader 
          title="Built on Excellence. Driven by Trust." 
          subtitle="At every step, we go beyond industry standards to deliver tiles that exceed expectations in quality, performance and design." 
        />

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-6 mb-16"
        >
          {features.map((feature, index) => (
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
              <h3 className="text-base font-bold text-[#00327b] mb-3">{feature.title}</h3>
              <p className="text-xs text-[#00327b]/70 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Global Presence Banner - Background matched to map color */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden bg-[#0a1628] mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-8 lg:p-12 items-center">
            {/* Left Content */}
            <div className="flex flex-col justify-center z-10">
              <p className="text-white/90 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                Global Presence
              </p>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                From Rajasthan to the World.
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-8">
                Proudly representing India on the global stage, Ace Ceramics tiles are trusted in homes, commercial spaces and landmark projects across the world.
              </p>

              {/* Stats Grid - COMMENTED OUT */}
              {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                      <stat.icon className="text-white" size={22} />
                    </div>
                    <p className="text-2xl lg:text-3xl font-bold text-white mb-1">{stat.value}</p>
                    <p className="text-white/70 text-xs">{stat.label}</p>
                  </motion.div>
                ))}
              </div> */}
            </div>

            {/* Right - World Map Image */}
            <div className="relative hidden lg:block">
              <div className="relative w-full h-full flex items-center justify-center rounded-xl overflow-hidden">
                <img
                  src={mapImage}
                  alt="Global Presence Map"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 lg:p-12 border border-[#00327b]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-1 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center flex-shrink-0">
                <UserPlus className="text-[#00327b]" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#00327b] mb-2">
                  Let's Build Something Remarkable Together
                </h4>
                <p className="text-[#00327b]/70 text-sm">
                  Partner with Ace Ceramics for quality surfaces that stand the test of time.
                </p>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="lg:col-span-2 flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Link to="/become-dealer">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-[#00327b] text-[#00327b] font-semibold hover:bg-[#00327b]/10 transition-all duration-300 group">
                  <UserPlus size={20} />
                  <span>Become a Dealer</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              
              <Link to="/contact-us">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#00327b] text-white font-semibold hover:bg-[#001f4d] transition-all duration-300 shadow-lg shadow-[#00327b]/20 group">
                  <FileText size={20} />
                  <span>Request a Quote</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyAceSection