import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'
import heroImage from '/src/assets/images/15.jpeg'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with CSS Filters (Brightness 0.4 makes it dark so white text pops) */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Premium Tiles Background"
          className="w-full h-full object-cover"
          style={{
            filter: 'brightness(0.4) contrast(0.9) saturate(0.5)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8 border border-white/20"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-white font-semibold text-sm tracking-wide uppercase">
              Premium Quality Tiles
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
            Transform Your Space with{' '}
            <span className="relative inline-block">
              Premium Tiles
              <span className="absolute -bottom-2 left-0 w-full h-2 bg-white/30 -z-10 rounded-full" />
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed max-w-2xl font-medium">
            We manufacture and export high-quality ceramic, porcelain, and floor tiles 
            for residential and commercial projects worldwide. Excellence in every tile.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link to="/products">
              <Button size="lg" className="w-full sm:w-auto bg-white text-[#00327b] hover:bg-white/90 font-bold">
                Explore Products
              </Button>
            </Link>
            <Link to="/contact-us">
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 font-bold"
              >
                Get a Quote
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-3 bg-white rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero