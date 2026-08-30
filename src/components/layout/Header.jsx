import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { companyInfo } from '../../data/mockData'
import logo from '/src/assets/images/logo.jpg'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
  }, [location])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Global', path: '/across-the-globe' },
       { 
      name: 'Collection', 
      path: '/products',
      dropdown: [
        { name: 'By Size', path: '/products?filter=size' },
        { name: 'By Surface', path: '/products?filter=surface' },
        { name: 'By Space', path: '/products?filter=space' }
      ]
    },
    { name: 'E-Catalogue', path: '/e-catalogue' },
    { name: 'Blogs', path: '/blogs' },
    { 
      name: 'About', 
      path: '/about',
      // dropdown: [
        // { name: 'Company Profile', path: '/company-profile' },
        // { name: 'Infrastructure', path: '/infrastructure' }
      // ]
    },
 
    { name: 'Contact', path: '/contact-us' },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-main/95 backdrop-blur-md shadow-sm border-b border-primary/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
         <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
  <Link to="/" className="flex items-center space-x-3 group">
    <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
      <img
        src={logo}
        alt="Ace Ceramic Logo"
        className="w-full h-full object-cover bg-transparent"
      />
    </div>

    <div>
      <h1 className="text-xl font-bold text-primary tracking-tight">
        {companyInfo.name}
      </h1>
    </div>
  </Link>
</motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div 
                key={link.path} 
                className="relative group"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={link.path}
                  className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    location.pathname === link.path 
                      ? 'text-primary bg-primary/10' 
                      : 'text-primary/70 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {link.name}
                  {link.dropdown && (
                    <motion.div
                      animate={{ rotate: activeDropdown === link.name ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={16} className="ml-1" />
                    </motion.div>
                  )}
                </Link>
                
                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-main border border-primary/10 rounded-xl shadow-xl overflow-hidden z-50"
                    >
                      {link.dropdown.map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Link
                            to={item.path}
                            className="block px-5 py-3 text-sm text-primary/70 hover:text-primary hover:bg-primary/5 hover:pl-6 transition-all duration-300 border-b border-primary/5 last:border-none"
                          >
                            {item.name}
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact-us"
                className="ml-4 inline-flex items-center px-6 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg font-medium shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
              >
                Get Quote
              </Link>
            </motion.div>
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-primary/70 hover:bg-primary/5 hover:text-primary transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
            {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-main border-t border-primary/10 shadow-xl absolute left-0 right-0 z-40"
          >
            {/* Added max-h and overflow-y to ensure it's scrollable on small screens */}
            <div className="px-4 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      location.pathname === link.path
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-primary/70 hover:bg-primary/5 hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </Link>
                  
                  {/* Dropdown Menu */}
                  {link.dropdown && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-4 mt-2 space-y-2 border-l-2 border-primary/10 pl-4 overflow-hidden"
                    >
                      {link.dropdown.map((item, idx) => (
                        <Link
                          key={idx}
                          to={item.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block px-4 py-2 text-sm text-primary/60 hover:text-primary transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ))}
              
              {/* Get Quote Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 + 0.2 }}
              >
                <Link
                  to="/contact-us"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full mt-4 bg-primary text-white px-6 py-3.5 rounded-xl font-medium text-center shadow-lg hover:bg-primary-dark transition-colors"
                >
                  Get Quote
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header