import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar, User, Eye } from 'lucide-react'

const BlogCard = ({ blog }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden card-shadow group"
    >
      <div className="relative overflow-hidden aspect-[16/9]">
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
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
    </motion.div>
  )
}

export default BlogCard