import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const ProductCard = ({ product, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group bg-card rounded-2xl overflow-hidden border border-primary/10 card-shadow flex flex-col h-full"
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Subtle gradient for smooth transition to content */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-60" />
      </div>
      
      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Category Badge */}
        <span className="inline-block w-fit px-3 py-1 bg-primary/5 text-primary rounded-full text-xs font-semibold uppercase tracking-wider border border-primary/10 mb-3">
          {product.category}
        </span>
        
        {/* Product Name */}
        <h3 className="text-xl font-bold text-main mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-1">
          {product.name}
        </h3>
        
        {/* Description */}
        <p className="text-primary/70 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description || 'Premium quality tiles designed for durability and elegant aesthetics.'}
        </p>
        
        {/* Sizes Tags */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {product.sizes.slice(0, 3).map((size, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 bg-main text-primary/80 rounded-md text-xs font-medium border border-primary/10"
              >
                {size}
              </span>
            ))}
            {product.sizes.length > 3 && (
              <span className="px-2.5 py-1 bg-main text-primary/60 rounded-md text-xs font-medium border border-primary/10">
                +{product.sizes.length - 3}
              </span>
            )}
          </div>
        )}
        
        {/* Always Visible View Details Button */}
        <Link 
          to={`/products/${product.id}`} 
          className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-3 px-4 rounded-xl font-semibold hover:bg-primary-dark transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-primary/20"
        >
          View Details
          <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </motion.div>
  )
}

export default ProductCard