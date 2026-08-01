import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'

const Layout = ({ children, seo = {} }) => {
  const defaultSEO = {
    title: 'Ace Ceramic - Premium Ceramic Tiles Manufacturer & Exporter',
    description: 'Leading manufacturer and exporter of premium ceramic, porcelain, and floor tiles. High quality tiles for residential and commercial projects worldwide.',
    keywords: 'ceramic tiles, porcelain tiles, floor tiles, wall tiles, tile manufacturer, tile exporter',
    ogImage: '/og-image.jpg'
  }

  const pageSEO = { ...defaultSEO, ...seo }

  return (
    <>
      <Helmet>
        <title>{pageSEO.title}</title>
        <meta name="description" content={pageSEO.description} />
        <meta name="keywords" content={pageSEO.keywords} />
        <meta property="og:title" content={pageSEO.title} />
        <meta property="og:description" content={pageSEO.description} />
        <meta property="og:image" content={pageSEO.ogImage} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageSEO.title} />
        <meta name="twitter:description" content={pageSEO.description} />
        <meta name="twitter:image" content={pageSEO.ogImage} />
      </Helmet>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen flex flex-col bg-main"
      >
        <Header />
        <motion.main 
          className="flex-grow pt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {children}
        </motion.main>
        <Footer />
      </motion.div>
    </>
  )
}

export default Layout