// import { motion } from 'framer-motion'

// const Input = ({ 
//   label, 
//   type = 'text', 
//   value, 
//   onChange, 
//   placeholder, 
//   required = false,
//   error,
//   className = '',
//   icon: Icon
// }) => {
//   return (
//     <motion.div 
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       className={`w-full ${className}`}
//     >
//       {label && (
//         <label className="block text-sm font-semibold text-main mb-2">
//           {label} {required && <span className="text-primary/60">*</span>}
//         </label>
//       )}
//       <div className="relative">
//         {Icon && (
//           <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60 pointer-events-none" size={20} />
//         )}
//         <input
//           type={type}
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           required={required}
//           className={`w-full px-4 py-3 bg-input border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 text-main placeholder-primary/50 ${
//             Icon ? 'pl-10' : ''
//           } ${
//             error ? 'border-primary/60 focus:ring-primary/40' : 'border-primary/20 hover:border-primary/40'
//           }`}
//         />
//       </div>
//       {error && (
//         <motion.p 
//           initial={{ opacity: 0, height: 0 }}
//           animate={{ opacity: 1, height: 'auto' }}
//           className="mt-1.5 text-sm text-primary/80 flex items-center gap-1"
//         >
//           <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//           </svg>
//           {error}
//         </motion.p>
//       )}
//     </motion.div>
//   )
// }

// export default Input


import { motion } from 'framer-motion'

const Input = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false,
  error,
  className = '',
  icon: Icon,
  name // <-- 1. Added name prop here
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`w-full ${className}`}
    >
      {label && (
        <label className="block text-sm font-semibold text-main mb-2">
          {label} {required && <span className="text-primary/60">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60 pointer-events-none" size={20} />
        )}
        <input
          type={type}
          name={name} // <-- 2. Added name attribute here so handleChange works
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="w-full px-4 py-3 bg-input border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-main placeholder-primary/50 transition-all duration-300"
        />
      </div>
      {error && (
        <motion.p 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-1.5 text-sm text-primary/80 flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </motion.p>
      )}
    </motion.div>
  )
}

export default Input