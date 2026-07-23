import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Plus, Edit, Trash2, Search } from 'lucide-react'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import { useAuth } from '../../hooks/useAuth'
import { api } from '../../services/api'

const AdminProducts = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin')
      return
    }
    
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const data = await api.getProducts()
        setProducts(data)
      } catch (err) {
        console.error('Failed to fetch products:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [isAuthenticated, navigate])

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <Helmet>
        <title>Manage Products - Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-[#0f172a]">
        {/* Header */}
        <header className="bg-[#1e293b] border-b border-white/10 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-white">Manage Products</h1>
                <p className="text-gray-400 text-sm mt-1">Add, edit, or remove products</p>
              </div>
              <Button onClick={() => navigate('/admin/dashboard')} variant="outline" className="border-white/10 hover:bg-white/10">
                Back to Dashboard
              </Button>
            </div>
          </div>
        </header>

        <Section padding="py-8" bgColor="main">
          <Container>
            {/* Search and Add */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#1e293b] border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary text-white placeholder-gray-500 transition-all"
                />
              </div>
              <Button>
                <Plus size={18} className="mr-2" />
                Add New Product
              </Button>
            </div>

            {/* Products Table */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#1e293b] rounded-xl border border-white/5 card-shadow overflow-hidden"
            >
              {loading ? (
                <div className="p-12 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
                  <p className="text-gray-400 mt-4">Loading products...</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#0f172a]">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Product</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Sizes</th>
                        <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredProducts.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="px-6 py-12 text-center text-gray-400">
                            No products found matching your search.
                          </td>
                        </tr>
                      ) : (
                        filteredProducts.map((product) => (
                          <motion.tr 
                            key={product.id} 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="hover:bg-white/5 transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover mr-4 border border-white/10" />
                                <div>
                                  <p className="font-semibold text-white">{product.name}</p>
                                  <p className="text-sm text-gray-400 truncate max-w-xs">{product.description?.substring(0, 50)}...</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-3 py-1 bg-primary/20 text-primary-light rounded-full text-xs font-medium border border-primary/30">
                                {product.category}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-300">
                              {product.sizes?.join(', ') || 'N/A'}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex justify-end space-x-2">
                                <button className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors">
                                  <Edit size={18} />
                                </button>
                                <button className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          </Container>
        </Section>
      </div>
    </>
  )
}

export default AdminProducts