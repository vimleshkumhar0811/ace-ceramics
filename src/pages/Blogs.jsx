import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { Calendar, User, Eye } from 'lucide-react'

const Blogs = () => {
  const blogs = [
    {
      id: 1,
      title: 'Ceramic Tile Manufacturer In India',
      excerpt: 'Discover why India is becoming a global hub for ceramic tile manufacturing...',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
      date: 'July 04, 2024',
      author: 'Admin',
      views: '4567'
    },
    {
      id: 2,
      title: 'Why 600x600 Floor Tiles are Ideal for Living Room',
      excerpt: 'Learn about the benefits of using 600x600 tiles in your living spaces...',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800',
      date: 'July 01, 2024',
      author: 'Admin',
      views: '4628'
    },
    {
      id: 3,
      title: 'Maintenance Tips for Keeping Your Glossy Tiles Shiny',
      excerpt: 'Expert tips on maintaining the shine and beauty of your glossy tiles...',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800',
      date: 'June 27, 2024',
      author: 'Admin',
      views: '3848'
    }
  ]

  return (
    <Layout seo={{ title: 'Blogs - Premium Tiles', description: 'Latest insights on tile trends and innovations' }}>
      <section className="relative py-24 bg-secondary">
        <Container className="text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Our Blogs</h1>
          <p className="text-gray-300">Tile Trends and Innovations</p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden card-shadow group"
              >
                <div className="relative overflow-hidden aspect-[16/9]">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                    <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{blog.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} /> {blog.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User size={14} /> {blog.author}
                      </span>
                    </div>
                    <span className="flex items-center gap-1">
                      <Eye size={14} /> {blog.views}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default Blogs