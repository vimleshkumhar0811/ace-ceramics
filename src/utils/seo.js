export const generateSEO = (pageData) => {
  return {
    title: pageData.title || 'Premium Tiles - Ceramic Tiles Manufacturer',
    description: pageData.description || 'Leading manufacturer and exporter of premium ceramic, porcelain, and floor tiles. High quality tiles for residential and commercial projects.',
    keywords: pageData.keywords || 'ceramic tiles, porcelain tiles, floor tiles, wall tiles, tile manufacturer, tile exporter',
    ogImage: pageData.ogImage || '/og-image.jpg',
    url: pageData.url || window.location.href
  }
}