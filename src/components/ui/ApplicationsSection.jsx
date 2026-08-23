import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sofa, Bath, ChefHat, Building2, Sun, Sparkles, Shield, PenTool, Droplets, Leaf, Home } from 'lucide-react'

const ApplicationsSection = () => {
  const spaces = [
    {
      id: 1,
      title: 'LIVING SPACES',
      description: 'Elegant surfaces that bring comfort and class to your everyday living.',
      icon: Sofa,
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800',
      link: '/products?space=living'
    },
    {
      id: 2,
      title: 'BATHROOMS',
      description: 'Create a spa-like retreat with tiles that are stylish, hygienic and easy to maintain.',
      icon: Bath,
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800',
      link: '/products?space=bathroom'
    },
    {
      id: 3,
      title: 'KITCHENS',
      description: 'Durable and stain-resistant surfaces that make your kitchen spaces shine.',
      icon: ChefHat,
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
      link: '/products?space=kitchen'
    },
    {
      id: 4,
      title: 'COMMERCIAL SPACES',
      description: 'High-performance tiles built for high-traffic areas.',
      icon: Building2,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      link: '/products?space=commercial'
    },
    {
      id: 5,
      title: 'OUTDOOR SPACES',
      description: 'Weather-resistant tiles for outdoor beauty that lasts.',
      icon: Sun,
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      link: '/products?space=outdoor'
    }
  ]

  const features = [
    { icon: Sparkles, label: 'Easy to Clean' },
    { icon: Shield, label: 'Durable & Long Lasting' },
    { icon: PenTool, label: 'Scratch Resistant' },
    { icon: Droplets, label: 'Stain Resistant' },
    { icon: Leaf, label: 'Environment Friendly' }
  ]

  return (
    <section className="relative bg-gray-50 py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 lg:mb-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[#c9a35b] text-sm font-semibold tracking-[0.25em] uppercase mb-3">
              Made for Every Space
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-[52px] font-bold text-[#071426] leading-[1.1] mb-5">
              Inspiring Spaces.<br />
              Endless Possibilities.
            </h2>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed max-w-xl">
              Ace Ceramics tiles are designed to elevate every environment with style, strength and sophistication.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:pl-8 lg:border-l border-gray-200"
          >
            <p className="text-gray-700 text-base leading-relaxed mb-6">
              From elegant homes to expansive commercial spaces, our tiles bring beauty and performance to every corner.
            </p>
            <Link to="/products">
              <button className="inline-flex items-center gap-3 px-8 py-4 rounded-xl border-2 border-[#c9a35b] text-[#c9a35b] font-semibold hover:bg-[#c9a35b]/10 transition-all duration-300 group">
                <span>View All Applications</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Spaces Grid - Complex Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {/* Living Spaces - Tall Card (col 1, spans 2 rows) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:row-span-2 lg:row-span-2 relative group overflow-hidden rounded-2xl min-h-[320px] md:min-h-[480px]"
          >
            <img
              src={spaces[0].image}
              alt={spaces[0].title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <div className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center mb-4 shadow-lg">
                <spaces icon className="text-[#c9a35b]" size={26} />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 uppercase tracking-wide">
                {spaces[0].title}
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-4 max-w-xs">
                {spaces[0].description}
              </p>
              <Link to={spaces[0].link} className="inline-flex items-center gap-2 text-[#c9a35b] font-semibold text-sm group/link">
                <span>Explore</span>
                <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Bathrooms - Tall Card (col 2, spans 2 rows) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="md:row-span-2 lg:row-span-2 relative group overflow-hidden rounded-2xl min-h-[320px] md:min-h-[480px]"
          >
            <img
              src={spaces[1].image}
              alt={spaces[1].title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <div className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center mb-4 shadow-lg">
                <spaces icon className="text-[#c9a35b]" size={26} />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 uppercase tracking-wide">
                {spaces[1].title}
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-4 max-w-xs">
                {spaces[1].description}
              </p>
              <Link to={spaces[1].link} className="inline-flex items-center gap-2 text-[#c9a35b] font-semibold text-sm group/link">
                <span>Explore</span>
                <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Kitchens - Wide Card (top right) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 relative group overflow-hidden rounded-2xl min-h-[240px]"
          >
            <img
              src={spaces[2].image}
              alt={spaces[2].title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent" />
            <div className="absolute top-6 left-6 lg:top-8 lg:left-8">
              <div className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
                <spaces icon className="text-[#c9a35b]" size={26} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 uppercase tracking-wide">
                {spaces[2].title}
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-4 max-w-md">
                {spaces[2].description}
              </p>
              <Link to={spaces[2].link} className="inline-flex items-center gap-2 text-[#c9a35b] font-semibold text-sm group/link">
                <span>Explore</span>
                <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Commercial Spaces */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative group overflow-hidden rounded-2xl min-h-[240px]"
          >
            <img
              src={spaces[3].image}
              alt={spaces[3].title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent" />
            <div className="absolute top-6 left-6">
              <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
                <spaces className="text-[#c9a35b]" size={22} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
              <h3 className="text-base lg:text-lg font-bold text-white mb-2 uppercase tracking-wide">
                {spaces[3].title}
              </h3>
              <p className="text-white/80 text-xs lg:text-sm leading-relaxed mb-3">
                {spaces[3].description}
              </p>
              <Link to={spaces[3].link} className="inline-flex items-center gap-2 text-[#c9a35b] font-semibold text-xs lg:text-sm group/link">
                <span>Explore</span>
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Outdoor Spaces */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="relative group overflow-hidden rounded-2xl min-h-[240px]"
          >
            <img
              src={spaces[4].image}
              alt={spaces[4].title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent" />
            <div className="absolute top-6 left-6">
              <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
                <spaces className="text-[#c9a35b]" size={22} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
              <h3 className="text-base lg:text-lg font-bold text-white mb-2 uppercase tracking-wide">
                {spaces[4].title}
              </h3>
              <p className="text-white/80 text-xs lg:text-sm leading-relaxed mb-3">
                {spaces[4].description}
              </p>
              <Link to={spaces[4].link} className="inline-flex items-center gap-2 text-[#c9a35b] font-semibold text-xs lg:text-sm group/link">
                <span>Explore</span>
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Banner - Designed for Real Life */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#071426] rounded-2xl p-8 lg:p-12 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-4 flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#c9a35b]/10 border border-[#c9a35b]/20 flex items-center justify-center flex-shrink-0">
                <Home className="text-[#c9a35b]" size={28} />
              </div>
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 leading-tight">
                  Designed for Real Life.
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Tiles that blend aesthetics with performance, perfect for every space and every style.
                </p>
              </div>
            </div>

            {/* Right Features */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-[#c9a35b]/10 border border-[#c9a35b]/20 flex items-center justify-center">
                    <feature.icon className="text-[#c9a35b]" size={22} />
                  </div>
                  <p className="text-white text-xs lg:text-sm font-medium leading-tight">
                    {feature.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ApplicationsSection