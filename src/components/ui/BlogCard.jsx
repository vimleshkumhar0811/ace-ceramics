import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar, User, Eye } from 'lucide-react'

const BlogCard = ({ blog }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card rounded-2xl overflow-hidden card-shadow group border border-primary/10"
    >
      <div className="relative overflow-hidden aspect-[16/9]">
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Using primary color with opacity for the image overlay to strictly maintain the 2-color rule */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent" />
        <div className="absolute top-4 left-4 bg-white/20 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm border border-white/30">
          {blog.category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-primary-dark transition-colors">
          <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
        </h3>
        <p className="text-primary/70 mb-4 line-clamp-2">{blog.excerpt}</p>
        <div className="flex items-center justify-between text-sm text-primary/60 pt-4 border-t border-primary/10">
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
    </motion.div>
  )
}

export default BlogCard