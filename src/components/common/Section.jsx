import { motion } from 'framer-motion'

const Section = ({ 
  children, 
  className = '', 
  id = '',
  bgColor = 'white',
  padding = 'py-20'
}) => {
  const bgColors = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    primary: 'bg-primary',
    secondary: 'bg-secondary text-white'
  }

  return (
    <section id={id} className={`${bgColors[bgColor]} ${padding} ${className}`}>
      {children}
    </section>
  )
}

export const Container = ({ children, className = '' }) => (
  <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
)

export const SectionHeader = ({ title, subtitle, align = 'center', light = false }) => {
  const alignClasses = {
    center: 'text-center',
    left: 'text-left',
    right: 'text-right'
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`${alignClasses[align]} mb-12`}
    >
      <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${light ? 'text-white' : 'text-secondary'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg ${light ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto`}>
          {subtitle}
        </p>
      )}
      <div className={`h-1 w-20 bg-primary mx-auto mt-4 ${align === 'left' ? 'ml-0' : align === 'right' ? 'mr-0' : ''}`} />
    </motion.div>
  )
}

export default Section