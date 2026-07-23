import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { Calendar, User, Eye, ArrowLeft } from 'lucide-react'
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
      <p class="text-gray-600 mb-6">India has emerged as a global hub for ceramic tile manufacturing, with Morbi, Gujarat becoming the epicenter of production. The region's strategic location, abundant raw materials, and skilled workforce have made it a preferred destination for tile manufacturers and exporters worldwide.</p>
      
      <h3 class="text-2xl font-bold text-secondary my-6">Why India is a Manufacturing Powerhouse</h3>
      <p class="text-gray-600 mb-6">India's ceramic tile industry has seen remarkable growth over the past two decades. The country now exports tiles to more than 50 countries globally, with a significant presence in the Middle East, Africa, Europe, and North America. The industry benefits from:</p>
      
      <ul class="list-disc pl-6 space-y-3 text-gray-600 mb-6">
        <li>Abundant raw material resources including high-quality clay deposits</li>
        <li>Advanced manufacturing technology and infrastructure</li>
        <li>Skilled workforce with generations of experience in tile production</li>
        <li>Strategic location with access to major shipping routes</li>
        <li>Competitive production costs without compromising on quality</li>
      </ul>
      
      <h3 class="text-2xl font-bold text-secondary my-6">Innovation in Indian Tile Manufacturing</h3>
      <p class="text-gray-600 mb-6">Indian manufacturers have embraced innovation to stay competitive in the global market. Modern production facilities now incorporate:</p>
      
      <ul class="list-disc pl-6 space-y-3 text-gray-600 mb-6">
        <li>Automated production lines for consistent quality</li>
        <li>Advanced digital printing technology for intricate designs</li>
        <li>Environmental sustainability measures in manufacturing</li>
        <li>Research and development centers for new tile technologies</li>
        <li>Quality control systems meeting international standards</li>
      </ul>
      
      <h3 class="text-2xl font-bold text-secondary my-6">Export Market Trends</h3>
      <p class="text-gray-600 mb-6">The global demand for Indian ceramic tiles continues to rise, driven by:</p>
      
      <ul class="list-disc pl-6 space-y-3 text-gray-600 mb-6">
        <li>Increasing urbanization worldwide creating demand for construction materials</li>
        <li>Growing preference for high-quality, affordable tiles in residential and commercial projects</li>
        <li>Indian manufacturers' ability to customize products according to international specifications</li>
        <li>Competitive pricing without compromising on quality or design</li>
        <li>Reliable supply chains and logistics infrastructure</li>
      </ul>
      
      <h3 class="text-2xl font-bold text-secondary my-6">Challenges and Opportunities</h3>
      <p class="text-gray-600 mb-6">While the Indian tile industry has made significant progress, it faces challenges including:</p>
      
      <ul class="list-disc pl-6 space-y-3 text-gray-600 mb-6">
        <li>Fluctuating raw material prices affecting production costs</li>
        <li>Increasing environmental regulations requiring sustainable practices</li>
        <li>Competition from other manufacturing hubs like China and Vietnam</li>
        <li>Need for continuous innovation to stay ahead of market trends</li>
      </ul>
      
      <p class="text-gray-600 mb-6">Despite these challenges, the industry has immense opportunities for growth, particularly in:</p>
      
      <ul class="list-disc pl-6 space-y-3 text-gray-600 mb-6">
        <li>Expanding into new international markets</li>
        <li>Developing eco-friendly and sustainable tile products</li>
        <li>Creating innovative tile designs that cater to changing consumer preferences</li>
        <li>Leveraging digital technology for better customer experience</li>
      </ul>
      
      <p class="text-gray-600 mb-6">As the global construction industry continues to grow, India's position as a leading ceramic tile manufacturer and exporter is expected to strengthen further. With ongoing investments in technology and quality, the future looks bright for Indian tile manufacturers.</p>
    `
  }

  return (
    <Layout seo={{ title: `${blog.title} - Premium Tiles`, description: 'Detailed information about ceramic tile manufacturing in India' }}>
      <section className="relative py-32 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {blog.title}
            </h1>
            <div className="flex justify-center items-center space-x-4 text-white/80 mb-6">
              <div className="flex items-center">
                <Calendar size={18} className="mr-2" />
                <span>{blog.date}</span>
              </div>
              <div className="flex items-center">
                <User size={18} className="mr-2" />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center">
                <Eye size={18} className="mr-2" />
                <span>{blog.views} views</span>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none mb-12">
                <div dangerouslySetInnerHTML={{ __html: blog.content }} />
              </div>
              
              <div className="bg-gray-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-secondary mb-4">Related Posts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2].map((item) => (
                    <div key={item} className="bg-white rounded-xl overflow-hidden card-shadow">
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <img 
                          src={`https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800`} 
                          alt={`Related post ${item}`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="text-lg font-bold text-secondary mb-2">
                          Why 600x600 Floor Tiles are Ideal for Living Room Spaces
                        </h4>
                        <p className="text-gray-600 mb-3 line-clamp-2">
                          Discover why 600x600 mm tiles are the perfect choice for your living room flooring...
                        </p>
                        <Link to="/blog/2" className="text-primary hover:text-primary-dark font-medium flex items-center">
                          Read more
                          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-8">
                <h3 className="text-xl font-bold text-secondary mb-6">About the Author</h3>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" 
                      alt="Author" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-secondary">Admin</h4>
                    <p className="text-gray-600">Senior Content Manager</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">
                  With over 10 years of experience in the ceramics industry, I provide insights on the latest trends and innovations in tile manufacturing and design.
                </p>
                
                <button className="w-full bg-primary text-white px-4 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors">
                  View all posts by Admin
                </button>
              </div>
              
              <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-secondary mb-6">Popular Posts</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-start">
                      <div className="w-16 h-16 rounded-xl overflow-hidden mr-4 flex-shrink-0">
                        <img 
                          src={`https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400`} 
                          alt={`Popular post ${item}`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-secondary mb-2 line-clamp-2">
                          {item === 1 ? 'Maintenance Tips for Keeping Your Glossy Tiles Shiny' : 
                           item === 2 ? 'Why 600x600 Floor Tiles are Ideal for Living Room' : 
                           'How to Choose the Right Tile for Your Space'}
                        </h4>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Calendar size={14} className="mr-1" />
                          {item === 1 ? 'June 27, 2024' : item === 2 ? 'July 01, 2024' : 'June 15, 2024'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default BlogDetail