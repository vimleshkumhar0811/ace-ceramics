import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import { Calendar, User, Eye, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

const BlogDetail = () => {
  const { id } = useParams()
  const blog = {
    id: 1,
    title: 'Ceramic Tile Manufacturer In India',
    author: 'Admin',
    date: 'July 04, 2024',
    views: '4567',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
    content: `
      <p class="text-primary/80 mb-6">India has emerged as a global hub for ceramic tile manufacturing, with Morbi, Gujarat becoming the epicenter of production. The region's strategic location, abundant raw materials, and skilled workforce have made it a preferred destination for tile manufacturers and exporters worldwide.</p>
      <h3 class="text-2xl font-bold text-main my-6">Why India is a Manufacturing Powerhouse</h3>
      <p class="text-primary/80 mb-6">India's ceramic tile industry has seen remarkable growth over the past two decades. The country now exports tiles to more than 50 countries globally, with a significant presence in the Middle East, Africa, Europe, and North America. The industry benefits from:</p>
      <ul class="list-disc pl-6 space-y-3 text-primary/80 mb-6">
        <li>Abundant raw material resources including high-quality clay deposits</li>
        <li>Advanced manufacturing technology and infrastructure</li>
        <li>Skilled workforce with generations of experience in tile production</li>
        <li>Strategic location with access to major shipping routes</li>
        <li>Competitive production costs without compromising on quality</li>
      </ul>
      <h3 class="text-2xl font-bold text-main my-6">Innovation in Indian Tile Manufacturing</h3>
      <p class="text-primary/80 mb-6">Indian manufacturers have embraced innovation to stay competitive in the global market. Modern production facilities now incorporate:</p>
      <ul class="list-disc pl-6 space-y-3 text-primary/80 mb-6">
        <li>Automated production lines for consistent quality</li>
        <li>Advanced digital printing technology for intricate designs</li>
        <li>Environmental sustainability measures in manufacturing</li>
        <li>Research and development centers for new tile technologies</li>
        <li>Quality control systems meeting international standards</li>
      </ul>
    `
  }

  return (
    <Layout seo={{ title: `${blog.title} - Premium Tiles`, description: 'Detailed information about ceramic tile manufacturing in India' }}>
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-main mb-6">{blog.title}</h1>
            <div className="flex justify-center items-center space-x-6 text-primary/60 mb-6">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-primary" />
                <span>{blog.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} className="text-primary" />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye size={18} className="text-primary" />
                <span>{blog.views} views</span>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none mb-12 prose-headings:text-main prose-p:text-primary/80" dangerouslySetInnerHTML={{ __html: blog.content }} />
              
              <div className="bg-card p-6 rounded-2xl border border-primary/10 card-shadow">
                <h3 className="text-xl font-bold text-main mb-4">Related Posts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2].map((item) => (
                    <motion.div key={item} whileHover={{ y: -5 }} className="bg-main rounded-xl overflow-hidden border border-primary/10">
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800" alt="Related post" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="p-4">
                        <h4 className="text-lg font-bold text-main mb-2 hover:text-primary transition-colors">Why 600x600 Floor Tiles are Ideal for Living Room Spaces</h4>
                        <p className="text-primary/70 mb-3 line-clamp-2 text-sm">Discover why 600x600 mm tiles are the perfect choice for your living room flooring...</p>
                        <Link to="/blog/2" className="text-primary hover:text-primary-dark font-medium flex items-center text-sm">
                          Read more <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card rounded-2xl p-6 border border-primary/10 card-shadow sticky top-24">
                <h3 className="text-xl font-bold text-main mb-6">About the Author</h3>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4 border-2 border-primary/20">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" alt="Author" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-main">Admin</h4>
                    <p className="text-primary/70 text-sm">Senior Content Manager</p>
                  </div>
                </div>
                <p className="text-primary/80 mb-6 text-sm">With over 10 years of experience in the ceramics industry, I provide insights on the latest trends and innovations in tile manufacturing and design.</p>
                <button className="w-full bg-primary text-white px-4 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors">View all posts by Admin</button>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 bg-card rounded-2xl p-6 border border-primary/10 card-shadow">
                <h3 className="text-xl font-bold text-main mb-6">Popular Posts</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <Link key={item} to={`/blog/${item}`} className="flex items-start group">
                      <div className="w-16 h-16 rounded-xl overflow-hidden mr-4 flex-shrink-0 border border-primary/10">
                        <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400" alt="Popular post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div>
                        <h4 className="font-bold text-main mb-2 line-clamp-2 group-hover:text-primary transition-colors text-sm">
                          {item === 1 ? 'Maintenance Tips for Keeping Your Glossy Tiles Shiny' : item === 2 ? 'Why 600x600 Floor Tiles are Ideal for Living Room' : 'How to Choose the Right Tile for Your Space'}
                        </h4>
                        <div className="flex items-center text-primary/60 text-xs">
                          <Calendar size={12} className="mr-1" />
                          {item === 1 ? 'June 27, 2024' : item === 2 ? 'July 01, 2024' : 'June 15, 2024'}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default BlogDetail