import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Facebook, Instagram, Linkedin, Twitter, Globe, ChevronRight } from 'lucide-react'
import { companyInfo } from '../../data/mockData'
import logo from '/src/assets/images/logo.png'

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
    global: [
      { name: 'Across The Globe', path: '/across-the-globe' },
      { name: 'E-Catalogue', path: '/e-catalogue' },
      { name: 'Blogs', path: '/blogs' },
      // { name: 'Events & Exhibition', path: '/events-exhibition' }
    ]
  }

  const footerSections = [
    { title: 'Company', links: footerLinks.company },
    { title: 'Global', links: footerLinks.global }
  ]

  return (
    <footer className="bg-main border-t border-primary/20">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand & Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-4 space-y-6"
          >
            <Link to="/" className="flex items-center space-x-3 group w-fit">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md group-hover:shadow-primary/20 transition-all duration-300 flex-shrink-0 overflow-hidden">
                <img
                  src={logo}
                  alt="Ace Ceramic Logo"
                  className="w-full h-full object-contain p-1"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary tracking-tight">{companyInfo.name}</h3>
              </div>
            </Link>
            
            <p className="text-primary/70 leading-relaxed text-sm lg:text-base">
              Leading manufacturer and global exporter of premium ceramic, porcelain, and floor tiles. 
              Crafting excellence and transforming spaces worldwide since 2009.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3 pt-2">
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
                  className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl bg-main border border-primary/20 flex items-center justify-center text-primary/70 hover:bg-primary/5 hover:text-primary hover:border-primary/40 hover:shadow-primary/20 transition-all duration-300"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Link Columns - Now perfectly balanced 4-4-4 */}
          {footerSections.map((section, index) => {
            // Balanced distribution: Brand=4, Company=4, Global=4
            const colSpanClass = index === 0 
              ? 'sm:col-span-1 lg:col-span-4' 
              : 'sm:col-span-1 lg:col-span-4'

            return (
              <motion.div 
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 1) * 0.1 }}
                className={colSpanClass}
              >
                <h4 className="text-lg font-bold text-primary mb-6 relative inline-block">
                  {section.title}
                  <motion.span 
                    initial={{ width: 0 }}
                    whileInView={{ width: 32 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index + 1) * 0.1 + 0.3, duration: 0.5 }}
                    className="absolute -bottom-2 left-0 h-1 bg-primary rounded-full"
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
                        className="group flex items-center text-primary/70 hover:text-primary transition-all duration-300 text-sm py-1"
                      >
                        <motion.div
                          initial={{ opacity: 0, x: -10, width: 0 }}
                          whileHover={{ opacity: 1, x: 0, width: 14 }}
                          className="mr-0 group-hover:mr-2 transition-all duration-300 flex-shrink-0"
                        >
                          <ChevronRight size={14} />
                        </motion.div>
                        {link.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Bottom Bar */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="border-t border-primary/20 bg-main"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-primary/60 text-xs sm:text-sm">
              © {currentYear} <span className="text-primary/90">{companyInfo.name}</span>. All rights reserved.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 w-full md:w-auto">
              <div className="flex items-center justify-center gap-2 text-primary/60 text-xs">
                <Globe size={14} className="flex-shrink-0" />
                <span>Exporting to 50+ Countries Worldwide</span>
              </div>
              
              {/* Responsive Divider */}
              <div className="h-px w-full sm:h-4 sm:w-px bg-primary/20"></div>
              
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm">
                <Link to="/privacy" className="text-primary/60 hover:text-primary transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="text-primary/60 hover:text-primary transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer