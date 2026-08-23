import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Factory, Award, Globe, Layers, Diamond, Settings, Lightbulb, Shield, Globe2 } from 'lucide-react'
import factoryMain from '/src/assets/images/home-section.png'

const AboutSection = () => {
  // const stats = [
  //   { value: '1500+', label: 'TONNES MONTHLY CAPACITY', icon: Factory },
  //   { value: '20+', label: 'YEARS OF EXPERTISE', icon: Award },
  //   { value: '30+', label: 'COUNTRIES SERVED', icon: Globe },
  //   { value: '300+', label: 'DESIGNS & FINISHES TO CHOOSE', icon: Layers }
  // ]

  const features = [
    { 
      icon: Diamond, 
      title: 'PREMIUM QUALITY', 
      description: 'Superior raw materials and strict quality control ensure lasting performance.' 
    },
    { 
      icon: Settings, 
      title: 'ADVANCED TECHNOLOGY', 
      description: 'State-of-the-art machinery and innovation at every step of production.' 
    },
    { 
      icon: Lightbulb, 
      title: 'INNOVATIVE DESIGNS', 
      description: 'A wide range of designs, finishes and formats inspired by global trends.' 
    },
    { 
      icon: Shield, 
      title: 'BUILT TO LAST', 
      description: 'Tiles that deliver strength, durability and timeless beauty.' 
    },
    { 
      icon: Globe2, 
      title: 'GLOBAL PRESENCE', 
      description: 'Trusted by partners in 30+ countries across the world.' 
    }
  ]

  return (
    <section className="relative bg-white overflow-hidden mt-10">
      {/* Stats Section */}
      {/* <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl border border-[#00327b]/20 p-8 lg:p-12"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center group-hover:bg-[#00327b]/20 transition-colors duration-300">
                  <stat.icon className="text-[#00327b]" size={28} />
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-[#00327b] mb-2">{stat.value}</h3>
                <p className="text-xs lg:text-sm text-[#00327b]/70 uppercase tracking-wider font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div> */}

      {/* About Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6">
              <p className="text-[#00327b] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                About Ace Ceramics
              </p>
              <div className="w-12 h-0.5 bg-[#00327b]" />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-[#00327b] leading-[1.15] mb-6">
              Designed with Purpose.<br />
              Manufactured with <span className="text-[#1a4fa8]">Precision.</span>
            </h2>
            
            <p className="text-[#00327b]/70 leading-relaxed mb-8 text-base lg:text-lg">
              Ace Ceramics is a leading manufacturer and exporter of premium ceramic, porcelain and vitrified tiles. From cutting-edge technology to strict quality control, every tile we create is a perfect blend of aesthetics, strength and durability.
            </p>
            
            <Link to="/about">
              <button className="inline-flex items-center gap-3 bg-[#00327b] hover:bg-[#001f4d] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-[#00327b]/20 hover:shadow-[#00327b]/30 group">
                <span>Know More About Us</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>

          {/* Right Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {/* Main Large Image */}
            <div className="col-span-2">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src={factoryMain || 'https://images.unsplash.com/photo-1565793298595-6a87eed2235f?w=1200'} 
                  alt="Ace Ceramics Factory" 
                  className="w-full h-64 lg:h-80 object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            
            {/* Smaller Images Grid */}
            {/* <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={factory1 || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee15b?w=600'} 
                alt="Manufacturing Process" 
                className="w-full h-40 lg:h-48 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={factory2 || 'https://images.unsplash.com/photo-1565043666747-69f6646db928?w=600'} 
                alt="Quality Control" 
                className="w-full h-40 lg:h-48 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={factory3 || 'https://images.unsplash.com/photo-1565514020176-db98e3f4b451?w=600'} 
                alt="Advanced Technology" 
                className="w-full h-40 lg:h-48 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={factory4 || 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600'} 
                alt="Warehouse" 
                className="w-full h-40 lg:h-48 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div> */}
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-[#00327b]/10 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center mb-4">
                  <feature.icon className="text-[#00327b]" size={24} />
                </div>
                <h3 className="text-base font-bold text-[#00327b] mb-2 uppercase tracking-wide">{feature.title}</h3>
                <div className="w-8 h-0.5 bg-[#00327b] mb-3" />
                <p className="text-sm text-[#00327b]/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection