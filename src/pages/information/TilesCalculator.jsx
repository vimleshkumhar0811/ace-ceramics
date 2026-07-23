import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container, SectionHeader } from '../../components/common/Section'
import { Calculator, Ruler, MapPin, ArrowRight } from 'lucide-react'

const TilesCalculator = () => {
  const [roomDimensions, setRoomDimensions] = useState({ length: '', width: '' })
  const [tileSize, setTileSize] = useState('600x600')
  const [wastePercentage, setWastePercentage] = useState(5)
  const [result, setResult] = useState(null)

  const calculateTiles = (e) => {
    e.preventDefault()
    
    const length = parseFloat(roomDimensions.length)
    const width = parseFloat(roomDimensions.width)
    
    if (isNaN(length) || isNaN(width) || length <= 0 || width <= 0) {
      alert('Please enter valid room dimensions')
      return
    }
    
    let tileLength, tileWidth
    switch (tileSize) {
      case '200x1200':
        tileLength = 120
        tileWidth = 20
        break
      case '600x600':
        tileLength = 60
        tileWidth = 60
        break
      case '600x1200':
        tileLength = 120
        tileWidth = 60
        break
      case '800x1600':
        tileLength = 160
        tileWidth = 80
        break
      default:
        tileLength = 60
        tileWidth = 60
    }
    
    const roomArea = length * width
    const tileArea = tileLength * tileWidth / 10000
    const tilesNeeded = roomArea / tileArea
    const wasteFactor = 1 + (wastePercentage / 100)
    const totalTiles = tilesNeeded * wasteFactor
    
    setResult({
      roomArea: roomArea.toFixed(2),
      tileArea: tileArea.toFixed(2),
      tilesNeeded: Math.ceil(tilesNeeded),
      totalTiles: Math.ceil(totalTiles),
      wastePercentage
    })
  }

  return (
    <Layout seo={{ title: 'Tiles Calculator - Premium Tiles', description: 'Calculate how many tiles you need for your project' }}>
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Calculator" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Tile <span className="text-white/80">Calculator</span>
            </h1>
            <p className="text-xl text-white/90">
              Estimate how many tiles you need for your project
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-secondary mb-6">Calculate Your Tile Requirements</h2>
              <p className="text-gray-600 mb-8">
                Enter your room dimensions and select your tile size to estimate how many tiles you'll need for your project.
              </p>
              
              <form onSubmit={calculateTiles} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Room Length (m)
                    </label>
                    <input
                      type="number"
                      value={roomDimensions.length}
                      onChange={(e) => setRoomDimensions({ ...roomDimensions, length: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="e.g. 5.5"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Room Width (m)
                    </label>
                    <input
                      type="number"
                      value={roomDimensions.width}
                      onChange={(e) => setRoomDimensions({ ...roomDimensions, width: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="e.g. 4.2"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tile Size
                  </label>
                  <select
                    value={tileSize}
                    onChange={(e) => setTileSize(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="200x1200">200 x 1200 mm</option>
                    <option value="600x600">600 x 600 mm</option>
                    <option value="600x1200">600 x 1200 mm</option>
                    <option value="800x1600">800 x 1600 mm</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Waste Percentage (%)
                  </label>
                  <div className="flex items-center">
                    <input
                      type="range"
                      min="0"
                      max="15"
                      value={wastePercentage}
                      onChange={(e) => setWastePercentage(e.target.value)}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="ml-4 font-medium text-gray-700">{wastePercentage}%</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-1">
                    Recommended: 5-10% for regular layouts, 10-15% for complex patterns
                  </p>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                >
                  Calculate Tiles
                </button>
              </form>
            </div>
            
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-secondary mb-6">Calculation Results</h3>
                
                {result ? (
                  <div className="space-y-6">
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">Room Area</span>
                        <span className="font-bold text-secondary">{result.roomArea} m²</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">Tile Area</span>
                        <span className="font-bold text-secondary">{result.tileArea} m²</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">Tiles Needed (Without Waste)</span>
                        <span className="font-bold text-secondary">{result.tilesNeeded}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Tiles Needed (With {result.wastePercentage}% Waste)</span>
                        <span className="font-bold text-secondary">{result.totalTiles}</span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-bold text-secondary mb-2">Important Notes</h4>
                      <ul className="list-disc pl-5 space-y-2 text-gray-600">
                        <li>These calculations are estimates only</li>
                        <li>Actual tile requirements may vary based on layout and pattern</li>
                        <li>Always order 5-10% extra tiles for cuts and future repairs</li>
                        <li>For complex patterns or irregular rooms, consider professional measurement</li>
                      </ul>
                    </div>
                    
                    <button
                      onClick={() => setResult(null)}
                      className="w-full mt-4 border border-primary text-primary px-6 py-3 rounded-lg font-medium hover:bg-primary/5 transition-colors"
                    >
                      Reset Calculator
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Calculator className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Enter your room dimensions to see the calculation results</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section bgColor="gray">
        <Container>
          <SectionHeader title="How to Measure Your Room" subtitle="Step-by-step guide for accurate measurements" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl card-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <MapPin className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Measure Your Room</h3>
              <p className="text-gray-600">
                Measure the length and width of your room in meters. For irregular rooms, divide into sections and measure each part separately.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl card-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Ruler className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Account for Waste</h3>
              <p className="text-gray-600">
                Add 5-15% extra tiles to account for cuts, breakage, and future repairs. Complex patterns require more waste allowance.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl card-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <ArrowRight className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Final Calculation</h3>
              <p className="text-gray-600">
                Multiply your room area by (1 + waste percentage) to get the total tiles needed. Round up to the nearest whole number.
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default TilesCalculator