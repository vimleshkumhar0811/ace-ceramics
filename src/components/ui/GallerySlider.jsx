import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const GallerySlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % images.length)
        setIsTransitioning(false)
      }, 500)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [images.length])

  const nextSlide = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % images.length)
      setIsTransitioning(false)
    }, 500)
  }

  const prevSlide = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex(prev => (prev - 1 + images.length) % images.length)
      setIsTransitioning(false)
    }, 500)
  }

  return (
    <section className="py-16 bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
            Our Gallery
          </p>
          <h2 className="text-4xl font-bold text-main">
            Premium Tile Installations
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-primary/20">
          <div className="relative h-[70vh] min-h-[400px]">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: index === currentIndex ? 1 : 0,
                  scale: index === currentIndex ? 1 : 0.9
                }}
                transition={{ 
                  duration: 0.5,
                  ease: "easeInOut",
                  delay: index === currentIndex ? 0 : 0.3
                }}
                className={`absolute inset-0 rounded-2xl overflow-hidden ${
                  isTransitioning ? 'transition-opacity duration-500' : ''
                }`}
              >
                <img 
                  src={image} 
                  alt={`Gallery ${index + 1}`} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-main/90 backdrop-blur-sm p-3 rounded-full shadow-lg border border-primary/20 hover:bg-primary/5 transition-colors z-10"
            aria-label="Previous slide"
          >
            <ArrowLeft className="text-main" size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-main/90 backdrop-blur-sm p-3 rounded-full shadow-lg border border-primary/20 hover:bg-primary/5 transition-colors z-10"
            aria-label="Next slide"
          >
            <ArrowRight className="text-main" size={24} />
          </button>

          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsTransitioning(true)
                  setTimeout(() => {
                    setCurrentIndex(index)
                    setIsTransitioning(false)
                  }, 500)
                }}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-primary w-8' : 'bg-primary/30 w-3'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default GallerySlider