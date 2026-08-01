import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../../components/layout/Layout'
import Section, { Container, SectionHeader } from '../../components/common/Section'
import { Calculator, Ruler, MapPin, ArrowRight, RefreshCcw } from 'lucide-react'
import Button from '../../components/common/Button'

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
      case '200x1200': tileLength = 120; tileWidth = 20; break
      case '600x600': tileLength = 60; tileWidth = 60; break
      case '600x1200': tileLength = 120; tileWidth = 60; break
      case '800x1600': tileLength = 160; tileWidth = 80; break
      default: tileLength = 60; tileWidth = 60
    }
    
    const roomArea = length * width
    const tileArea = (tileLength * tileWidth) / 10000
    const tilesNeeded = roomArea / tileArea
    const wasteFactor = 1 + (wastePercentage / 100)
    const totalTiles = Math.ceil(tilesNeeded * wasteFactor)
    
    setResult({
      roomArea: roomArea.toFixed(2),
      tileArea: tileArea.toFixed(2),
      tilesNeeded: Math.ceil(tilesNeeded),
      totalTiles,
      wastePercentage
    })
  }

  return (
    <Layout seo={{ title: 'Tiles Calculator - Premium Tiles', description: 'Calculate how many tiles you need for your project' }}>
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Calculator" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-6">
              Tile <span className="text-primary">Calculator</span>
            </h1>
            <p className="text-xl text-primary/70">
              Estimate how many tiles you need for your project
            </p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-main mb-6">Calculate Your Requirements</h2>
              <p className="text-primary/70 mb-8">
                Enter your room dimensions and select your tile size to estimate how many tiles you'll need.
              </p>
              
              <form onSubmit={calculateTiles} className="space-y-6 bg-card p-8 rounded-2xl border border-primary/10 card-shadow">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-main mb-2">Room Length (m)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={roomDimensions.length}
                      onChange={(e) => setRoomDimensions({ ...roomDimensions, length: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-main placeholder-primary/50 transition-all"
                      placeholder="e.g. 5.5"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-main mb-2">Room Width (m)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={roomDimensions.width}
                      onChange={(e) => setRoomDimensions({ ...roomDimensions, width: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-main placeholder-primary/50 transition-all"
                      placeholder="e.g. 4.2"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-main mb-2">Tile Size</label>
                  <select
                    value={tileSize}
                    onChange={(e) => setTileSize(e.target.value)}
                    className="w-full px-4 py-3 bg-input border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-main transition-all appearance-none cursor-pointer"
                  >
                    <option value="200x1200" className="text-main">200 x 1200 mm</option>
                    <option value="600x600" className="text-main">600 x 600 mm</option>
                    <option value="600x1200" className="text-main">600 x 1200 mm</option>
                    <option value="800x1600" className="text-main">800 x 1600 mm</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-main mb-2">
                    Waste Percentage: <span className="text-primary font-bold">{wastePercentage}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    value={wastePercentage}
                    onChange={(e) => setWastePercentage(e.target.value)}
                    className="w-full h-2 bg-primary/10 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <p className="text-primary/60 text-xs mt-2">
                    Recommended: 5-10% for regular layouts, 10-15% for complex patterns
                  </p>
                </div>
                
                <Button type="submit" size="lg" className="w-full">
                  <Calculator size={18} className="mr-2" />
                  Calculate Tiles
                </Button>
              </form>
            </motion.div>
            
            {/* Results Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-card rounded-2xl p-8 border border-primary/10 card-shadow h-full flex flex-col">
                <h3 className="text-2xl font-bold text-main mb-6">Calculation Results</h3>
                
                <AnimatePresence mode="wait">
                  {result ? (
                    <motion.div 
                      key="results"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6 flex-grow"
                    >
                      <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-primary/70">Room Area</span>
                          <span className="font-bold text-main text-lg">{result.roomArea} m²</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-primary/70">Tile Area</span>
                          <span className="font-bold text-main">{result.tileArea} m²</span>
                        </div>
                        <div className="h-px bg-primary/10" />
                        <div className="flex justify-between items-center">
                          <span className="text-primary/70">Tiles Needed (Base)</span>
                          <span className="font-bold text-main">{result.tilesNeeded}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2">
                          <span className="text-primary font-semibold">Total Tiles (with {result.wastePercentage}% waste)</span>
                          <span className="font-bold text-primary text-2xl">{result.totalTiles}</span>
                        </div>
                      </div>
                      
                      <div className="bg-main p-6 rounded-xl border border-primary/10">
                        <h4 className="font-bold text-main mb-3 flex items-center gap-2">
                          <Ruler size={18} className="text-primary" /> Important Notes
                        </h4>
                        <ul className="list-disc pl-5 space-y-2 text-primary/70 text-sm">
                          <li>These calculations are estimates only</li>
                          <li>Actual requirements may vary based on layout and pattern</li>
                          <li>Always order 5-10% extra for cuts and future repairs</li>
                          <li>For complex patterns, consider professional measurement</li>
                        </ul>
                      </div>
                      
                      <Button variant="outline" className="w-full border-primary/20 hover:bg-primary/5 text-primary" onClick={() => setResult(null)}>
                        <RefreshCcw size={18} className="mr-2" />
                        Reset Calculator
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-12 flex-grow flex flex-col items-center justify-center"
                    >
                      <div className="w-20 h-20 bg-main rounded-full flex items-center justify-center mb-4 border border-primary/10">
                        <Calculator className="w-10 h-10 text-primary/60" />
                      </div>
                      <p className="text-primary/70">Enter your room dimensions to see the calculation results</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      <Section bgColor="card">
        <Container>
          <SectionHeader title="How to Measure Your Room" subtitle="Step-by-step guide for accurate measurements" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: MapPin, title: 'Measure Your Room', desc: 'Measure the length and width of your room in meters. For irregular rooms, divide into sections and measure each part separately.' },
              { icon: Ruler, title: 'Account for Waste', desc: 'Add 5-15% extra tiles to account for cuts, breakage, and future repairs. Complex patterns require more waste allowance.' },
              { icon: ArrowRight, title: 'Final Calculation', desc: 'Multiply your room area by (1 + waste percentage) to get the total tiles needed. Round up to the nearest whole number.' }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card p-8 rounded-2xl border border-primary/10 card-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-bold text-main mb-3">{step.title}</h3>
                <p className="text-primary/70 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default TilesCalculator