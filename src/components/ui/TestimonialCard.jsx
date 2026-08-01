import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const TestimonialCard = ({ testimonial }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5 }}
      className="bg-card rounded-2xl p-8 card-shadow border border-primary/10 relative overflow-hidden"
    >
      {/* Decorative Quote Icon */}
      <Quote className="text-primary/10 absolute -top-4 -right-4 text-8xl pointer-events-none" />
      
      <div className="flex items-center mb-6 relative z-10">
        {Array(5).fill().map((_, i) => (
          // Replaced yellow-400 with primary to strictly maintain the 2-color rule
          <Star key={i} className="text-primary mr-1" size={18} fill="currentColor" />
        ))}
      </div>
      
      <div className="relative z-10 mb-8">
        <p className="text-primary/80 text-lg italic leading-relaxed">
          "{testimonial.text}"
        </p>
      </div>
      
      <div className="flex items-center relative z-10">
        <div className="w-14 h-14 rounded-full overflow-hidden mr-4 border-2 border-primary/20">
          <img 
            src={testimonial.image} 
            alt={testimonial.name} 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="text-lg font-bold text-main">{testimonial.name}</h4>
          <p className="text-primary text-sm font-medium">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default TestimonialCard