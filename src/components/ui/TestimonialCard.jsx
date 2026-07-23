import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const TestimonialCard = ({ testimonial }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5 }}
      className="bg-[#1e293b] rounded-2xl p-8 card-shadow border border-white/5 relative overflow-hidden"
    >
      {/* Decorative Quote Icon */}
      <Quote className="text-primary/10 absolute -top-4 -right-4 text-8xl pointer-events-none" />
      
      <div className="flex items-center mb-6 relative z-10">
        {Array(5).fill().map((_, i) => (
          <Star key={i} className="text-yellow-400 mr-1" size={18} fill="currentColor" />
        ))}
      </div>
      
      <div className="relative z-10 mb-8">
        <p className="text-gray-300 text-lg italic leading-relaxed">
          "{testimonial.text}"
        </p>
      </div>
      
      <div className="flex items-center relative z-10">
        <div className="w-14 h-14 rounded-full overflow-hidden mr-4 border-2 border-primary/30">
          <img 
            src={testimonial.image} 
            alt={testimonial.name} 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
          <p className="text-primary text-sm font-medium">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default TestimonialCard