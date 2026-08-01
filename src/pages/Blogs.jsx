import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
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
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920" alt="Blogs" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-4">Our <span className="text-primary">Blogs</span></h1>
            <p className="text-xl text-primary/70">Tile Trends and Innovations</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-card rounded-2xl overflow-hidden border border-primary/10 card-shadow group"
              >
                <div className="relative overflow-hidden aspect-[16/9]">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  {/* Using primary color with opacity for the overlay to strictly maintain the 2-color rule while keeping white text readable */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-main mb-3 group-hover:text-primary transition-colors">
                    <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                  </h3>
                  <p className="text-primary/70 mb-4 line-clamp-2 text-sm">{blog.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-primary/60 pt-4 border-t border-primary/10">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} className="text-primary/60" /> {blog.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User size={14} className="text-primary/60" /> {blog.author}
                      </span>
                    </div>
                    <span className="flex items-center gap-1">
                      <Eye size={14} className="text-primary/60" /> {blog.views}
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