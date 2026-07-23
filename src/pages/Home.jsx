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
import { Building2, Award, Globe, Users } from 'lucide-react'

const Home = () => {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const [cats, prods] = await Promise.all([
        api.getCategories(),
        api.getProducts()
      ])
      setCategories(cats)
      setProducts(prods.slice(0, 4))
    }
    fetchData()
  }, [])

  const features = [
    {
      icon: Building2,
      title: 'Modern Manufacturing',
      description: 'State-of-the-art facilities with advanced technology for premium quality tiles'
    },
    {
      icon: Award,
      title: 'Quality Certified',
      description: 'ISO certified products meeting international quality standards'
    },
    {
      icon: Globe,
      title: 'Global Export',
      description: 'Exporting to 50+ countries with reliable logistics and timely delivery'
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: 'Dedicated team to assist you from selection to delivery'
    }
  ]

  return (
    <Layout
      seo={{
        title: 'Premium Tiles - Leading Ceramic Tiles Manufacturer & Exporter',
        description: 'Transform your space with our premium collection of ceramic, porcelain, and floor tiles. 15+ years of excellence in tile manufacturing and export.'
      }}
    >
      <Helmet>
        <title>Premium Tiles - Leading Ceramic Tiles Manufacturer & Exporter</title>
      </Helmet>

      <Hero />

      {/* Categories Section */}
      <Section id="categories" bgColor="gray">
        <Container>
          <SectionHeader
            title="Our Product Categories"
            subtitle="Explore our comprehensive range of premium tiles designed for every space and style"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured Products */}
      <Section id="products">
        <Container>
          <SectionHeader
            title="Featured Products"
            subtitle="Discover our most popular tile collections crafted with precision and quality"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products">
              <Button size="lg">View All Products</Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Why Choose Us */}
      <Section bgColor="secondary" padding="py-24">
        <Container>
          <SectionHeader
            title="Why Choose Us"
            subtitle="We combine quality, innovation, and service to deliver exceptional products"
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Get in touch with our experts today and discover the perfect tiles for your next project
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" variant="secondary">
                  Request a Quote
                </Button>
              </Link>
              <Link to="/products">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  Browse Catalog
                </Button>
              </Link>
            </div>
          </motion.div>
        </Container>
      </Section>
    </Layout>
  )
}

export default Home