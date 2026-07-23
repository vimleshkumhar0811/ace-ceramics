import { motion } from 'framer-motion'

const Loading = ({ message = 'Loading...' }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0f172a]"
    >
      {/* Premium Dual-Ring Spinner */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        
        {/* Outer Ring - Rotates Clockwise */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-primary/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Inner Ring - Rotates Counter-Clockwise */}
        <motion.div
          className="absolute inset-2 rounded-full border-4 border-transparent border-b-primary-light border-l-primary-light/40"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Glowing Center Pulse */}
        <motion.div
          className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
          animate={{ 
            scale: [1, 1.3, 1], 
            opacity: [0.3, 0.6, 0.3] 
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      
      {/* Pulsing Loading Text */}
      <motion.p 
        className="mt-8 text-lg font-medium text-gray-300 tracking-widest uppercase"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {message}
      </motion.p>
    </motion.div>
  )
}

export default Loading