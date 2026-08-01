import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const CategoryCard = ({ category, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-2xl bg-card border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
    >
      <Link 
        to={`/products?category=${category.slug}`} 
        className="block p-6 sm:p-8 h-full flex flex-col justify-between min-h-[160px] sm:min-h-[200px]"
      >
        {/* Top Section: Number/Icon and Title */}
        <div>
          <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors duration-300">
            <span className="text-primary font-bold text-lg">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          
          <h3 className="text-xl sm:text-2xl font-bold text-main group-hover:text-primary transition-colors duration-300">
            {category.name}
          </h3>
        </div>
        
        {/* Bottom Section: Action Link */}
        <div className="flex items-center text-primary font-medium mt-6 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-sm sm:text-base">Explore Collection</span>
          <ArrowRight 
            size={18} 
            className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
          />
        </div>
      </Link>
    </motion.div>
  )
}

export default CategoryCard