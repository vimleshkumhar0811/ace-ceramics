import { Link } from 'react-router-dom'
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

  return (
    <footer className="bg-secondary text-white">
      {/* Newsletter / Catalog CTA Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold mb-2">Download Our Latest Catalog</h3>
              <p className="text-gray-400">Get exclusive access to our newest tile collections and export pricing.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative flex-grow sm:flex-grow-0">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full sm:w-80 pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
              <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40">
                <Download size={20} />
                Get Catalog
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Column 1: Brand & Info (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                <span className="text-white font-bold text-2xl">P</span>
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{companyInfo.name}</h3>
                <p className="text-xs text-primary-light font-medium tracking-wider uppercase">Premium Tiles Co.</p>
              </div>
            </Link>
            
            <p className="text-gray-400 leading-relaxed text-sm">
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
                <a 
                  key={idx}
                  href={social.href} 
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 hover:-translate-y-1"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company (Span 2) */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold mb-6 text-white relative inline-block">
              Company
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center text-gray-400 hover:text-primary transition-all duration-300 text-sm"
                  >
                    <ChevronRight size={14} className="mr-1 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products (Span 3) */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold mb-6 text-white relative inline-block">
              Products
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center text-gray-400 hover:text-primary transition-all duration-300 text-sm"
                  >
                    <ChevronRight size={14} className="mr-1 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Global (Span 3) */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold mb-6 text-white relative inline-block">
              Global
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {footerLinks.global.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center text-gray-400 hover:text-primary transition-all duration-300 text-sm"
                  >
                    <ChevronRight size={14} className="mr-1 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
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
      </div>
    </footer>
  )
}

export default Footer