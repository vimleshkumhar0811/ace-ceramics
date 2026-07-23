import { Helmet } from 'react-helmet-async'
import Header from './Header'
import Footer from './Footer'

const Layout = ({ children, seo = {} }) => {
  const defaultSEO = {
    title: 'Premium Tiles - Ceramic Tiles Manufacturer & Exporter',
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
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </div>
    </>
  )
}

export default Layout