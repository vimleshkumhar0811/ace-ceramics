import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const ProductCard = ({ product, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-white rounded-2xl overflow-hidden card-shadow"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Link
          to={`/products/${product.id}`}
          className="absolute bottom-4 left-4 right-4 bg-white text-secondary py-3 px-6 rounded-lg font-semibold flex items-center justify-between opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
        >
          View Details
          <ArrowRight size={18} />
        </Link>
      </div>
      
      <div className="p-6">
        <span className="text-sm text-primary font-semibold">{product.category}</span>
        <h3 className="text-xl font-bold text-secondary mt-2 mb-3">{product.name}</h3>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard