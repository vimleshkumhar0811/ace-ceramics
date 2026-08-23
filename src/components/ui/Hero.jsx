// // import { motion } from 'framer-motion'
// // import { ArrowRight, Factory, Award, Globe2, Layers3 } from 'lucide-react'
// // import { Link } from 'react-router-dom'
// // import Button from '../common/Button'
// // import heroImage from '/src/assets/images/15.jpeg'

// // const Hero = () => {
// //   return (
// //     <section className="relative min-h-[680px] lg:min-h-[720px] flex items-center overflow-hidden">
// //       {/* Background Image */}
// //       <div className="absolute inset-0 z-0">
// //         <img
// //           src={heroImage}
// //           alt="Premium ceramic and porcelain tiles"
// //           className="w-full h-full object-cover"
// //           style={{
// //             filter: 'brightness(0.78) contrast(1.02) saturate(0.72)',
// //           }}
// //         />

// //         {/* Dark overlay - stronger on the left like reference design */}
// //         <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/95 via-[#071426]/75 via-[45%] to-[#071426]/10" />

// //         {/* Bottom subtle overlay */}
// //         <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#071426]/35 to-transparent" />
// //       </div>

// //       {/* Main Content */}
// //       <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-40 lg:pt-28 lg:pb-44">
// //         <motion.div
// //           initial={{ opacity: 0, y: 30 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.8, ease: 'easeOut' }}
// //           className="max-w-3xl"
// //         >
// //           {/* Eyebrow */}
// //           <motion.div
// //             initial={{ opacity: 0, x: -20 }}
// //             animate={{ opacity: 1, x: 0 }}
// //             transition={{ delay: 0.15, duration: 0.6 }}
// //             className="mb-5"
// //           >
// //             <p className="text-white/90 text-xs sm:text-sm font-medium tracking-[0.28em] uppercase">
// //               Crafted for modern spaces
// //             </p>

// //             <div className="mt-4 w-14 h-[3px] bg-[#c9a35b]" />
// //           </motion.div>

// //           {/* Main Heading */}
// //           <motion.h1
// //             initial={{ opacity: 0, y: 25 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.25, duration: 0.75 }}
// //             className="text-[42px] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[68px] font-extrabold leading-[1.04] tracking-tight text-white"
// //           >
// //             Tiles inspired by desire
// //           </motion.h1>

// //           {/* Description */}
// //           <motion.p
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.4, duration: 0.7 }}
// //             className="mt-6 max-w-2xl text-base sm:text-lg lg:text-[17px] leading-7 text-white/80"
// //           >
// //            We manufacture and export high-quality ceramic, porcelain, and floor tiles for residential and commercial projects worldwide. Excellence in every tile.
// //           </motion.p>

// //           {/* Buttons */}
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.55, duration: 0.7 }}
// //             className="flex flex-col sm:flex-row gap-4 mt-8"
// //           >
// //             <Link to="/products">
// //               <Button
// //                 size="lg"
// //                 className="group w-full sm:w-auto min-w-[172px] bg-[#06489a] hover:bg-[#0756b5] text-white border border-[#1262bd] shadow-lg shadow-black/20 font-semibold"
// //               >
// //                 <span>Explore Collection</span>
// //               </Button>
// //             </Link>

// //             <Link to="/contact-us">
// //               <Button
// //                 variant="outline"
// //                 size="lg"
// //                 className="group w-full sm:w-auto min-w-[140px] border border-[#c9a35b] text-white hover:bg-white/10 font-semibold backdrop-blur-sm"
// //               >
// //                 <span>Get a Quote</span>
// //               </Button>
// //             </Link>
// //           </motion.div>
// //         </motion.div>
// //       </div>

// //       {/* Mobile Scroll Indicator */}
// //       <motion.div
// //         initial={{ opacity: 0 }}
// //         animate={{ opacity: 1 }}
// //         transition={{ delay: 1.2 }}
// //         className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 hidden sm:block lg:hidden"
// //       >
// //         <div className="w-5 h-8 border border-white/30 rounded-full flex justify-center">
// //           <motion.div
// //             animate={{ y: [0, 8, 0] }}
// //             transition={{
// //               repeat: Infinity,
// //               duration: 1.5,
// //               ease: 'easeInOut',
// //             }}
// //             className="w-1 h-2 bg-white/70 rounded-full mt-1.5"
// //           />
// //         </div>
// //       </motion.div>
// //     </section>
// //   )
// // }

// // export default Hero

// import { useState, useEffect } from 'react'
// import { motion } from 'framer-motion'
// import { ArrowRight, Factory, Award, Globe, Layers, Package, DollarSign } from 'lucide-react'
// import { Link } from 'react-router-dom'
// import Button from '../common/Button'
// import { api } from '../../services/api'
// // import heroImage from '/src/assets/images/15.jpeg'
// import heroImage from '/src/assets/images/home.png'

// const Hero = () => {
//   const [companyStats, setCompanyStats] = useState(null)

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const stats = await api.getCompanyStats()
//         setCompanyStats(stats)
//       } catch (error) {
//         console.error("Error fetching company stats:", error)
//       }
//     }
//     fetchStats()
//   }, [])

//   const formatNumber = (num) => {
//     if (!num) return '0'
//     if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
//     if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
//     return num
//   }

//   return (
//     <section className="relative min-h-[850px] lg:min-h-[900px] flex flex-col justify-between overflow-hidden">
//       {/* Background Image */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src={heroImage}
//           alt="Premium ceramic and porcelain tiles"
//           className="w-full h-full object-cover"
//           // style={{
//           //   filter: 'brightness(0.78) contrast(1.02) saturate(0.72)',
//           // }}
//         />

//         {/* Dark overlay - stronger on the left like reference design */}
//         {/* <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/95 via-[#071426]/75 via-[45%] to-[#071426]/10" /> */}

//         {/* Bottom subtle overlay */}
//         {/* <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#071426]/90 to-transparent" /> */}
//       </div>

//       {/* Main Content */}
//       <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-12 lg:pt-32 lg:pb-20 flex-grow flex flex-col justify-center">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, ease: 'easeOut' }}
//           className="max-w-3xl"
//         >
//           {/* Eyebrow */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.15, duration: 0.6 }}
//             className="mb-5"
//           >
//             <p className="text-[#c9a35b] text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase">
//               Crafted for modern spaces
//             </p>
//             <div className="mt-4 w-14 h-[3px] bg-[#c9a35b]" />
//           </motion.div>

//           {/* Main Heading */}
//           <motion.h1
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.25, duration: 0.75 }}
//             className="text-[42px] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[68px] font-extrabold leading-[1.04] tracking-tight text-white"
//           >
//             Tiles inspired by desire
//           </motion.h1>

//           {/* Description */}
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4, duration: 0.7 }}
//             className="mt-6 max-w-2xl text-base sm:text-lg lg:text-[17px] leading-7 text-white/80"
//           >
//             We manufacture and export high-quality ceramic, porcelain, and floor tiles for residential and commercial projects worldwide. Excellence in every tile.
//           </motion.p>

//           {/* Buttons */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.55, duration: 0.7 }}
//             className="flex flex-col sm:flex-row gap-4 mt-8"
//           >
//             <Link to="/products">
//               <Button
//                 size="lg"
//                 className="group w-full sm:w-auto min-w-[172px] bg-[#06489a] hover:bg-[#0756b5] text-white border border-[#1262bd] shadow-lg shadow-black/20 font-semibold"
//               >
//                 <span>Explore Collection</span>
//               </Button>
//             </Link>

//             <Link to="/contact-us">
//               <Button
//                 variant="outline"
//                 size="lg"
//                 className="group w-full sm:w-auto min-w-[140px] border border-[#c9a35b] text-[#c9a35b] hover:bg-[#c9a35b]/10 font-semibold backdrop-blur-sm"
//               >
//                 <span>Get a Quote</span>
//               </Button>
//             </Link>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Achievements / Stats Section */}
//       {companyStats && (
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.8, duration: 0.8 }}
//           className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-12 lg:pb-16"
//         >
//           <div className="bg-[#071426]/60 backdrop-blur-md rounded-2xl border border-white/10 p-6 lg:p-8">
//             {/* Primary Stats */}
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-xl bg-[#c9a35b]/10 border border-[#c9a35b]/20 flex items-center justify-center flex-shrink-0">
//                   <Award className="text-[#c9a35b]" size={24} />
//                 </div>
//                 <div>
//                   <p className="text-2xl lg:text-3xl font-bold text-white">{companyStats.experience_years}+</p>
//                   <p className="text-xs lg:text-sm text-white/60 uppercase tracking-wider font-medium">Years Experience</p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-xl bg-[#c9a35b]/10 border border-[#c9a35b]/20 flex items-center justify-center flex-shrink-0">
//                   <Layers className="text-[#c9a35b]" size={24} />
//                 </div>
//                 <div>
//                   <p className="text-2xl lg:text-3xl font-bold text-white">{companyStats.total_products}+</p>
//                   <p className="text-xs lg:text-sm text-white/60 uppercase tracking-wider font-medium">Products</p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-xl bg-[#c9a35b]/10 border border-[#c9a35b]/20 flex items-center justify-center flex-shrink-0">
//                   <Globe className="text-[#c9a35b]" size={24} />
//                 </div>
//                 <div>
//                   <p className="text-2xl lg:text-3xl font-bold text-white">{companyStats.countries_served}+</p>
//                   <p className="text-xs lg:text-sm text-white/60 uppercase tracking-wider font-medium">Countries Served</p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-xl bg-[#c9a35b]/10 border border-[#c9a35b]/20 flex items-center justify-center flex-shrink-0">
//                   <Factory className="text-[#c9a35b]" size={24} />
//                 </div>
//                 <div>
//                   <p className="text-2xl lg:text-3xl font-bold text-white">{formatNumber(companyStats.tiles_produced)}</p>
//                   <p className="text-xs lg:text-sm text-white/60 uppercase tracking-wider font-medium">Tiles Produced</p>
//                 </div>
//               </div>
//             </div>
            
//             {/* Secondary Stats (Hidden on mobile, shown on md+) */}
//             <div className="hidden md:grid grid-cols-3 gap-8 mt-8 pt-8 border-t border-white/10">
//               <div className="flex items-center gap-4">
//                 <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
//                   <Package className="text-white/70" size={20} />
//                 </div>
//                 <div>
//                   <p className="text-xl font-bold text-white">{formatNumber(companyStats.total_exports)}</p>
//                   <p className="text-xs text-white/50 uppercase tracking-wider font-medium">Total Exports</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-4">
//                 <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
//                   <DollarSign className="text-white/70" size={20} />
//                 </div>
//                 <div>
//                   <p className="text-xl font-bold text-white">${formatNumber(companyStats.total_sales)}</p>
//                   <p className="text-xs text-white/50 uppercase tracking-wider font-medium">Total Sales</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-4">
//                 <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
//                   <Layers className="text-white/70" size={20} />
//                 </div>
//                 <div>
//                   <p className="text-xl font-bold text-white">{companyStats.total_categories}+</p>
//                   <p className="text-xs text-white/50 uppercase tracking-wider font-medium">Categories</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       )}

//       {/* Mobile Scroll Indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1.2 }}
//         className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden sm:block lg:hidden"
//       >
//         <div className="w-5 h-8 border border-white/30 rounded-full flex justify-center">
//           <motion.div
//             animate={{ y: [0, 8, 0] }}
//             transition={{
//               repeat: Infinity,
//               duration: 1.5,
//               ease: 'easeInOut',
//             }}
//             className="w-1 h-2 bg-white/70 rounded-full mt-1.5"
//           />
//         </div>
//       </motion.div>
//     </section>
//   )
// }

// export default Hero

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Factory, Award, Globe, Layers, Package, DollarSign } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'
import { api } from '../../services/api'
import heroImage from '/src/assets/images/home.png'

const Hero = () => {
  const [companyStats, setCompanyStats] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const stats = await api.getCompanyStats()
        setCompanyStats(stats)
      } catch (error) {
        console.error("Error fetching company stats:", error)
      }
    }
    fetchStats()
  }, [])

  const formatNumber = (num) => {
    if (!num) return '0'
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num
  }

  return (
    <section className="relative min-h-[850px] lg:min-h-[900px] flex flex-col justify-between overflow-hidden bg-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Premium ceramic and porcelain tiles"
          className="w-full h-full object-cover"
        />
        {/* Light overlay to ensure dark blue text is readable and image looks crisp, not muddy/blurry */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/55 via-white/20 to-white/0" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-12 lg:pt-32 lg:pb-20 flex-grow flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-5"
          >
            <p className="text-[#00327b] text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase">
              Crafted for modern spaces
            </p>
            <div className="mt-4 w-14 h-[3px] bg-[#00327b]" />
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.75 }}
            className="text-[42px] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[68px] font-extrabold leading-[1.04] tracking-tight text-[#00327b]"
          >
            Tiles inspired by desire
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-6 max-w-2xl text-base sm:text-lg lg:text-[17px] leading-7 text-[#00327b]/80 font-medium"
          >
            We manufacture and export high-quality ceramic, porcelain, and floor tiles for residential and commercial projects worldwide. Excellence in every tile.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 mt-8"
          >
            <Link to="/products">
              <Button
                size="lg"
                className="group w-full sm:w-auto min-w-[172px] bg-[#00327b] hover:bg-[#001f4d] text-white border border-[#00327b] shadow-lg shadow-[#00327b]/20 font-semibold"
              >
                <span>Explore Collection</span>
                {/* <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" /> */}
              </Button>
            </Link>

            <Link to="/contact-us">
              <Button
                variant="outline"
                size="lg"
                className="group w-full sm:w-auto min-w-[140px] border-2 border-[#00327b] text-[#00327b] hover:bg-[#00327b]/10 font-semibold backdrop-blur-sm"
              >
                <span>Get a Quote</span>
                {/* <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" /> */}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Achievements / Stats Section */}
      {companyStats && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-12 lg:pb-16"
        >
          <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#00327b]/10 p-6 lg:p-8 shadow-xl">
            {/* Primary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center flex-shrink-0">
                  <Award className="text-[#00327b]" size={24} />
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-[#00327b]">{companyStats.experience_years}+</p>
                  <p className="text-xs lg:text-sm text-[#00327b]/70 uppercase tracking-wider font-medium">Years Experience</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center flex-shrink-0">
                  <Layers className="text-[#00327b]" size={24} />
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-[#00327b]">{companyStats.total_products}+</p>
                  <p className="text-xs lg:text-sm text-[#00327b]/70 uppercase tracking-wider font-medium">Products</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center flex-shrink-0">
                  <Globe className="text-[#00327b]" size={24} />
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-[#00327b]">{companyStats.countries_served}+</p>
                  <p className="text-xs lg:text-sm text-[#00327b]/70 uppercase tracking-wider font-medium">Countries Served</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00327b]/10 border border-[#00327b]/20 flex items-center justify-center flex-shrink-0">
                  <Factory className="text-[#00327b]" size={24} />
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-[#00327b]">{formatNumber(companyStats.tiles_produced)}</p>
                  <p className="text-xs lg:text-sm text-[#00327b]/70 uppercase tracking-wider font-medium">Tiles Produced</p>
                </div>
              </div>
            </div>
            
            {/* Secondary Stats (Hidden on mobile, shown on md+) */}
            <div className="hidden md:grid grid-cols-3 gap-8 mt-8 pt-8 border-t border-[#00327b]/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#00327b]/5 border border-[#00327b]/10 flex items-center justify-center flex-shrink-0">
                  <Package className="text-[#00327b]/70" size={20} />
                </div>
                <div>
                  <p className="text-xl font-bold text-[#00327b]">{formatNumber(companyStats.total_exports)}</p>
                  <p className="text-xs text-[#00327b]/60 uppercase tracking-wider font-medium">Total Exports</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#00327b]/5 border border-[#00327b]/10 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="text-[#00327b]/70" size={20} />
                </div>
                <div>
                  <p className="text-xl font-bold text-[#00327b]">${formatNumber(companyStats.total_sales)}</p>
                  <p className="text-xs text-[#00327b]/60 uppercase tracking-wider font-medium">Total Sales</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#00327b]/5 border border-[#00327b]/10 flex items-center justify-center flex-shrink-0">
                  <Layers className="text-[#00327b]/70" size={20} />
                </div>
                <div>
                  <p className="text-xl font-bold text-[#00327b]">{companyStats.total_categories}+</p>
                  <p className="text-xs text-[#00327b]/60 uppercase tracking-wider font-medium">Categories</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Mobile Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden sm:block lg:hidden"
      >
        <div className="w-5 h-8 border border-[#00327b]/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: 'easeInOut',
            }}
            className="w-1 h-2 bg-[#00327b]/70 rounded-full mt-1.5"
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero