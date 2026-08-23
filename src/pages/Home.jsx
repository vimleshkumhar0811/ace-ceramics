// import { useEffect, useState } from 'react'
// import { motion } from 'framer-motion'
// import { Helmet } from 'react-helmet-async'
// import Layout from '../components/layout/Layout'
// import Hero from '../components/ui/Hero'
// import CategoryCard from '../components/ui/CategoryCard'
// import ProductCard from '../components/ui/ProductCard'
// import Section, { Container, SectionHeader } from '../components/common/Section'
// import Button from '../components/common/Button'
// import { Link } from 'react-router-dom'
// import { api } from '../services/api'
// import { Building2, Award, Globe, Users, ArrowRight, TrendingUp, Package, DollarSign } from 'lucide-react'

// const Home = () => {
//   const [categories, setCategories] = useState([])
//   const [products, setProducts] = useState([])
//   const [companyStats, setCompanyStats] = useState(null)

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [cats, prods, stats] = await Promise.all([
//           api.getCategories(), 
//           api.getProducts(),
//           api.getCompanyStats()
//         ])
//         setCategories(cats)
//         setProducts(prods.slice(0, 4)) // Show top 4 featured products
//         setCompanyStats(stats)
//       } catch (error) {
//         console.error("Error fetching home data:", error)
//       }
//     }
//     fetchData()
//   }, [])

//   const features = [
//     { icon: Building2, title: 'Modern Manufacturing', description: 'State-of-the-art facilities with advanced technology for premium quality tiles' },
//     { icon: Award, title: 'Quality Certified', description: 'ISO certified products meeting international quality standards' },
//     { icon: Globe, title: 'Global Export', description: 'Exporting to 50+ countries with reliable logistics and timely delivery' },
//     { icon: Users, title: 'Expert Support', description: 'Dedicated team to assist you from selection to delivery' }
//   ]

//   const formatNumber = (num) => {
//     if (!num) return '0'
//     if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
//     if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
//     return num
//   }

//   return (
//     <Layout seo={{ title: 'Ace Ceramic - Leading Ceramic Tiles Manufacturer & Exporter', description: 'Tiles inspired by desire' }}>
//       <Hero />

//       {/* ==========================================
//           DYNAMIC STATS SECTION 
//       ========================================== */}
//       {companyStats && (
//         <Section bgColor="primary" className="py-20">
//           <Container>
//             <motion.div 
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               className="mb-12 text-center"
//             >
//               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Achievements</h2>
//               <p className="text-white/80 max-w-2xl mx-auto">Driving excellence in the tile industry with impressive growth and global reach</p>
//             </motion.div>

//             {/* Main Stats Grid */}
//             <motion.div 
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.1 }}
//               className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-12"
//             >
//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center">
//                 <p className="text-4xl md:text-5xl font-extrabold text-white mb-2">{companyStats.experience_years}+</p>
//                 <p className="text-white/80 font-medium text-sm md:text-base">Years Experience</p>
//               </div>
//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center">
//                 <p className="text-4xl md:text-5xl font-extrabold text-white mb-2">{companyStats.total_products}+</p>
//                 <p className="text-white/80 font-medium text-sm md:text-base">Products</p>
//               </div>
//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center">
//                 <p className="text-4xl md:text-5xl font-extrabold text-white mb-2">{companyStats.total_categories}+</p>
//                 <p className="text-white/80 font-medium text-sm md:text-base">Categories</p>
//               </div>
//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center">
//                 <p className="text-4xl md:text-5xl font-extrabold text-white mb-2">{companyStats.countries_served}+</p>
//                 <p className="text-white/80 font-medium text-sm md:text-base">Countries Served</p>
//               </div>
//             </motion.div>

//             {/* Secondary Stats */}
//             <motion.div 
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.2 }}
//               className="grid grid-cols-1 md:grid-cols-3 gap-6"
//             >
//               <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center">
//                 <Package className="w-8 h-8 text-white/80 mx-auto mb-3" />
//                 <p className="text-3xl font-bold text-white mb-1">{formatNumber(companyStats.tiles_produced)}</p>
//                 <p className="text-white/70 text-sm">Tiles Produced</p>
//               </div>
//               <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center">
//                 <TrendingUp className="w-8 h-8 text-white/80 mx-auto mb-3" />
//                 <p className="text-3xl font-bold text-white mb-1">{formatNumber(companyStats.total_exports)}</p>
//                 <p className="text-white/70 text-sm">Total Exports</p>
//               </div>
//               <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center">
//                 <DollarSign className="w-8 h-8 text-white/80 mx-auto mb-3" />
//                 <p className="text-3xl font-bold text-white mb-1">${formatNumber(companyStats.total_sales)}</p>
//                 <p className="text-white/70 text-sm">Total Sales</p>
//               </div>
//             </motion.div>
//           </Container>
//         </Section>
//       )}

//       {/* Categories Section */}
//       <Section bgColor="main" id="categories">
//         <Container>
//           <SectionHeader title="Our Product Categories" subtitle="Explore our comprehensive range of premium tiles designed for every space and style" />
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {categories.map((category, index) => (
//               <CategoryCard key={category.id} category={category} index={index} />
//             ))}
//           </div>
//         </Container>
//       </Section>

//       {/* Featured Products Section */}
//       <Section bgColor="card" id="products">
//         <Container>
//           <SectionHeader title="Featured Products" subtitle="Discover our most popular tile collections crafted with precision and quality" />
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {products.map((product, index) => (
//               <ProductCard key={product.id} product={product} index={index} />
//             ))}
//           </div>
//           <div className="text-center mt-12">
//             <Link to="/products">
//               <Button size="lg">
//                 View All Products 
//               </Button>
//             </Link>
//           </div>
//         </Container>
//       </Section>

//       {/* Why Choose Us Section */}
//       <Section bgColor="main" padding="py-24">
//         <Container>
//           <SectionHeader title="Why Choose Us" subtitle="We combine quality, innovation, and service to deliver exceptional products" />
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {features.map((feature, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, margin: "-50px" }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ y: -5 }}
//                 className="text-center p-8 rounded-2xl bg-card border border-primary/10 card-shadow"
//               >
//                 <div className="w-16 h-16 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
//                   <feature.icon className="text-primary" size={32} />
//                 </div>
//                 <h3 className="text-xl font-bold text-main mb-3">{feature.title}</h3>
//                 <p className="text-primary/70 text-sm leading-relaxed">{feature.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </Container>
//       </Section>
//     </Layout>
//   )
// }

// export default Home


import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Hero from '../components/ui/Hero'
import CategoryCard from '../components/ui/CategoryCard'
import ProductCard from '../components/ui/ProductCard'
import Section, { Container, SectionHeader } from '../components/common/Section'
import Button from '../components/common/Button'
import { Link } from 'react-router-dom'
import { api } from '../services/api'
import { Building2, Award, Globe, Users, ArrowRight } from 'lucide-react'
import AboutSection from '../components/ui/AboutSection'
import CollectionsSection from '../components/ui/CollectionsSection'
import QualitySection from '../components/ui/QualitySection'
import WhyAceSection from '../components/ui/WhyAceSection'
import ApplicationsSection from '../components/ui/ApplicationsSection'

const Home = () => {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cats, prods] = await Promise.all([
          api.getCategories(), 
          api.getProducts()
        ])
        setCategories(cats)
        setProducts(prods.slice(0, 4)) // Show top 4 featured products
      } catch (error) {
        console.error("Error fetching home data:", error)
      }
    }
    fetchData()
  }, [])

  const features = [
    { icon: Building2, title: 'Modern Manufacturing', description: 'State-of-the-art facilities with advanced technology for premium quality tiles' },
    { icon: Award, title: 'Quality Certified', description: 'ISO certified products meeting international quality standards' },
    { icon: Globe, title: 'Global Export', description: 'Exporting to 50+ countries with reliable logistics and timely delivery' },
    { icon: Users, title: 'Expert Support', description: 'Dedicated team to assist you from selection to delivery' }
  ]

  return (
    <Layout seo={{ title: 'Ace Ceramic - Leading Ceramic Tiles Manufacturer & Exporter', description: 'Tiles inspired by desire' }}>
      <Hero />

 {/* Add About Section below Hero */}
      <AboutSection />
      {/* Categories Section */}
      {/* <Section bgColor="main" id="categories">
        <Container>
          <SectionHeader title="Our Product Categories" subtitle="Explore our comprehensive range of premium tiles designed for every space and style" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </Container>
      </Section> */}

      {/* Featured Products Section */}
      <Section bgColor="card" id="products">
        <Container>
          <SectionHeader title="Featured Products" subtitle="Discover our most popular tile collections crafted with precision and quality" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products">
              <Button size="lg">
                View All Products 
              </Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Applications Section - NEW */}
      {/* <ApplicationsSection /> */}
      

         {/* Collections Section */}
      <CollectionsSection />

         {/* Quality & Technology Section */}
      <QualitySection />

      {/* Why Ace Ceramics Section */}
      <WhyAceSection />

      {/* Why Choose Us Section */}
      <Section bgColor="main" padding="py-24">
        <Container>
          <SectionHeader title="Why Choose Us" subtitle="We combine quality, innovation, and service to deliver exceptional products" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center p-8 rounded-2xl bg-card border border-primary/10 card-shadow"
              >
                <div className="w-16 h-16 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-main mb-3">{feature.title}</h3>
                <p className="text-primary/70 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default Home