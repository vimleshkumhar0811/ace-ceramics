import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, LayoutGrid, Layers, Star, Download, BookOpen } from 'lucide-react'
import { SectionHeader } from '../common/Section'

const CollectionsSection = () => {
  // Updated to match your actual filters: Size, Surface, Space
  const collections = [
    {
      id: 1,
      title: 'BY SIZE',
      description: 'Find the perfect dimensions for your space, from compact formats to grand, expansive slabs.',
      icon: LayoutGrid,
      link: '/products?filter=size'
    },
    {
      id: 2,
      title: 'BY SURFACE',
      description: 'Choose from glossy, matte, or textured finishes to perfectly match your aesthetic vision.',
      icon: Layers,
      link: '/products?filter=surface'
    },
    {
      id: 3,
      title: 'BY SPACE',
      description: 'Tailored tile solutions designed specifically for living rooms, bathrooms, kitchens, and outdoors.',
      icon: Star,
      link: '/products?filter=space'
    }
  ]

  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      {/* Subtle marble texture background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/marble.png')] opacity-20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader title="Explore Our Tile Collections" subtitle="A wide range of ceramic, porcelain and vitrified tiles crafted for every style, every space and every aspiration." />

        {/* Collections Grid - Changed to 3 columns since we have 3 items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16 max-w-6xl mx-auto">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#00327b]/20 flex flex-col"
            >
              {/* 
                ==========================================
                IMAGE SECTION (COMMENTED OUT FOR NOW)
                Uncomment the <img> and <div> below when you have images.
                The placeholder above it keeps the card looking great in the meantime.
                ==========================================
              */}
              <div className="relative h-48 bg-gradient-to-br from-[#00327b]/5 to-[#00327b]/10 flex items-center justify-center">
                <collection.icon className="text-[#00327b]/20" size={64} />
                
                {/* UNCOMMENT THIS BLOCK WHEN YOU HAVE IMAGES:
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00327b]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                */}
              </div>

              {/* Content */}
              <div className="p-6 lg:p-7 flex flex-col flex-grow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center group-hover:bg-[#00327b]/20 transition-colors duration-300">
                    <collection.icon className="text-[#00327b]" size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-[#00327b] uppercase tracking-wide">
                    {collection.title}
                  </h3>
                </div>
                
                <p className="text-[#00327b]/70 text-sm leading-relaxed mb-6 flex-grow">
                  {collection.description}
                </p>
                
                <Link
                  to={collection.link}
                  className="inline-flex items-center gap-2 text-[#00327b] font-semibold text-sm group/link hover:text-[#001f4d] transition-colors duration-300"
                >
                  <span>Explore Collection</span>
                  <ArrowRight 
                    size={16} 
                    className="group-hover/link:translate-x-1 transition-transform duration-300" 
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#00327b] rounded-2xl p-8 lg:p-12 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                <BookOpen className="text-white" size={32} />
              </div>
              <div>
                <h3 className="text-2xl lg:text-[28px] font-bold text-white mb-3 leading-tight">
                  Inspiration at Your Fingertips
                </h3>
                <p className="text-white/80 text-base leading-relaxed">
                  Browse our e-catalogue to discover the full range of designs, sizes, finishes and technical details.
                </p>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Link to="/e-catalogue">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300 group">
                  <Download size={20} className="group-hover:-translate-y-0.5 transition-transform" />
                  <span>Download E-Catalogue</span>
                </button>
              </Link>
              
              <Link to="/products">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white text-[#00327b] font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg shadow-black/10 group">
                  <BookOpen size={20} className="group-hover:scale-110 transition-transform" />
                  <span>View All Collections</span>
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CollectionsSection