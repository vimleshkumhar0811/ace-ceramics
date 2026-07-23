import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const TestimonialCard = ({ testimonial }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl p-8 shadow-lg"
    >
      <div className="flex items-center mb-4">
        {Array(5).fill().map((_, i) => (
          <Star key={i} className="text-yellow-400" size={20} fill="currentColor" />
        ))}
      </div>
      
      <div className="relative">
        <Quote className="text-primary/20 absolute -top-10 -right-10 text-7xl" />
        <p className="text-gray-600 text-lg italic mb-6">
          "{testimonial.text}"
        </p>
      </div>
      
      <div className="flex items-center">
        <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
          <img 
            src={testimonial.image} 
            alt={testimonial.name} 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="text-xl font-bold text-secondary">{testimonial.name}</h4>
          <p className="text-gray-500">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default TestimonialCard