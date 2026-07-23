import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar, User, Eye } from 'lucide-react'

const BlogCard = ({ blog }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-[#1e293b] rounded-2xl overflow-hidden card-shadow group border border-white/5"
    >
      <div className="relative overflow-hidden aspect-[16/9]">
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        <div className="absolute top-4 left-4 bg-primary/20 text-white px-3 py-1 rounded-full text-sm">
          {blog.category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
          <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
        </h3>
        <p className="text-gray-400 mb-4 line-clamp-2">{blog.excerpt}</p>
        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-white/5">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Calendar size={14} className="text-gray-400" /> {blog.date}
            </span>
            <span className="flex items-center gap-1">
              <User size={14} className="text-gray-400" /> {blog.author}
            </span>
          </div>
          <span className="flex items-center gap-1">
            <Eye size={14} className="text-gray-400" /> {blog.views}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default BlogCard