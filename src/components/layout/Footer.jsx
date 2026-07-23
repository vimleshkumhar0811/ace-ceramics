import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, Globe, Download, ChevronRight } from 'lucide-react'
import { companyInfo } from '../../data/mockData'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Company Profile', path: '/company-profile' },
      { name: 'Infrastructure', path: '/infrastructure' },
      { name: 'Our Products', path: '/products' },
      { name: 'Contact', path: '/contact-us' }
    ],
    products: [
      { name: 'Floor Tiles', path: '/collection/size/600-x-600-mm' },
      { name: 'Wall Tiles', path: '/collection/size/600-x-600-mm' },
      { name: 'Porcelain Tiles', path: '/collection/size/600-x-600-mm' },
      { name: 'Ceramic Tiles', path: '/collection/size/600-x-600-mm' },
      { name: 'Outdoor Tiles', path: '/collection/size/600-x-600-mm' },
      { name: 'Mosaic Tiles', path: '/collection/size/600-x-600-mm' }
    ],
    global: [
      { name: 'Across The Globe', path: '/across-the-globe' },
      { name: 'E-Catalogue', path: '/e-catalogue' },
      { name: 'Blogs', path: '/blogs' },
      { name: 'Events & Exhibition', path: '/events-exhibition' }
    ]
  }

  const footerSections = [
    { title: 'Company', links: footerLinks.company },
    { title: 'Products', links: footerLinks.products },
    { title: 'Global', links: footerLinks.global }
  ]

  return (
    <footer className="bg-[#0f172a] border-t border-white/10">
      {/* Newsletter / Catalog CTA Section */}
      <div className="border-b border-white/10 bg-gradient-to-b from-[#1e293b]/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold text-white mb-3">Download Our Latest Catalog</h3>
              <p className="text-gray-400 max-w-xl">Get exclusive access to our newest tile collections and export pricing.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative flex-grow sm:flex-grow-0">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full sm:w-80 pl-12 pr-4 py-4 bg-[#1e293b] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-4 rounded-xl font-semibold shadow-[0_4px_14px_rgba(6,182,212,0.4)] hover:shadow-[0_6px_20px_rgba(6,182,212,0.6)] transition-all duration-300"
              >
                <Download size={20} />
                Get Catalog
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Column 1: Brand & Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-6"
          >
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary/40 transition-all duration-300">
                <span className="text-white font-bold text-2xl">P</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">{companyInfo.name}</h3>
                <p className="text-xs text-primary font-medium tracking-wider uppercase">Premium Tiles Co.</p>
              </div>
            </Link>
            
            <p className="text-gray-400 leading-relaxed">
              Leading manufacturer and global exporter of premium ceramic, porcelain, and floor tiles. 
              Crafting excellence and transforming spaces worldwide since 2009.
            </p>

            {/* Social Links */}
            <div className="flex space-x-3 pt-2">
              {[
                { icon: Facebook, href: companyInfo.social.facebook, label: 'Facebook' },
                { icon: Instagram, href: companyInfo.social.instagram, label: 'Instagram' },
                { icon: Linkedin, href: companyInfo.social.linkedin, label: 'LinkedIn' },
                { icon: Twitter, href: companyInfo.social.twitter, label: 'Twitter' }
              ].map((social, idx) => (
                <motion.a 
                  key={idx}
                  href={social.href} 
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl bg-[#1e293b] border border-white/10 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white hover:border-primary hover:shadow-[0_4px_14px_rgba(6,182,212,0.4)] transition-all duration-300"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Link Columns */}
          {footerSections.map((section, index) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index + 1) * 0.1 }}
              className={`lg:col-span-${index === 0 ? '2' : index === 1 ? '3' : '3'}`}
            >
              <h4 className="text-lg font-bold text-white mb-6 relative inline-block">
                {section.title}
                <motion.span 
                  initial={{ width: 0 }}
                  whileInView={{ width: 32 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index + 1) * 0.1 + 0.3, duration: 0.5 }}
                  className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full"
                />
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li 
                    key={link.path}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index + 1) * 0.1 + linkIndex * 0.05 }}
                  >
                    <Link 
                      to={link.path} 
                      className="group flex items-center text-gray-400 hover:text-primary transition-all duration-300 text-sm py-1"
                    >
                      <motion.div
                        initial={{ opacity: 0, x: -10, width: 0 }}
                        whileHover={{ opacity: 1, x: 0, width: 14 }}
                        className="mr-0 group-hover:mr-2 transition-all duration-300"
                      >
                        <ChevronRight size={14} />
                      </motion.div>
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="border-t border-white/10 bg-[#0b1120]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} <span className="text-gray-300">{companyInfo.name}</span>. All rights reserved.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <Globe size={14} />
                <span>Exporting to 50+ Countries Worldwide</span>
              </div>
              <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
              <div className="flex space-x-6 text-sm">
                <Link to="/privacy" className="text-gray-500 hover:text-primary transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="text-gray-500 hover:text-primary transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer