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
      className="group bg-[#1e293b] rounded-2xl overflow-hidden card-shadow border border-white/5"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 right-4"
        >
          <Link
            to={`/products/${product.id}`}
            className="block w-full bg-primary text-white py-3 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:bg-primary-dark transition-colors duration-300"
          >
            View Details
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
      
      <div className="p-6">
        <span className="text-xs font-bold text-primary uppercase tracking-wider">{product.category}</span>
        <h3 className="text-xl font-bold text-white mt-2 mb-3 group-hover:text-primary transition-colors duration-300">
          {product.name}
        </h3>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-[#334155] text-gray-300 rounded-lg text-xs font-medium border border-white/5"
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