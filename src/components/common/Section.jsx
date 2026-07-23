import { motion } from 'framer-motion'

const Section = ({ 
  children, 
  className = '', 
  id = '',
  bgColor = 'main', // Default changed to 'main' for dark theme
  padding = 'py-20'
}) => {
  const bgColors = {
    main: 'bg-[#0f172a]',             // Slate 900 (Main Background)
    card: 'bg-[#1e293b]',             // Slate 800 (Card/Surface Background)
    primary: 'bg-primary',
    secondary: 'bg-secondary text-white',
    gradient: 'bg-gradient-to-b from-[#0f172a] to-[#1e293b]'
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
    center: 'text-center items-center',
    left: 'text-left items-start',
    right: 'text-right items-end'
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col ${alignClasses[align]} mb-12`}
    >
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg ${light ? 'text-gray-300' : 'text-gray-400'} max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className={`h-1.5 bg-gradient-to-r from-primary to-primary-light rounded-full mt-4 ${align === 'left' ? 'mr-auto' : align === 'right' ? 'ml-auto' : 'mx-auto'}`} 
      />
    </motion.div>
  )
}

export default Section