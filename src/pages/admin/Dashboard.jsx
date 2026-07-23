import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { 
  Package, 
  Users, 
  MessageSquare, 
  TrendingUp, 
  LogOut,
  Plus,
  Edit,
  Trash2
} from 'lucide-react'
import Layout from '../../components/layout/Layout'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import { useAuth } from '../../hooks/useAuth'
import { api } from '../../services/api'

const Dashboard = () => {
  const navigate = useNavigate()
  const { isAuthenticated, logout } = useAuth()
  const [stats, setStats] = useState({
    products: 0,
    inquiries: 0,
    categories: 0,
    monthlyGrowth: 0
  })

  useEffect(() => {
    // REMOVED: if (!isAuthenticated) navigate('/admin') 
    // ProtectedRoute already handles this safely.
    
    // Fetch stats
    const fetchStats = async () => {
      const products = await api.getProducts()
      const categories = await api.getCategories()
      setStats({
        products: products.length,
        inquiries: 24, // Mock data
        categories: categories.length,
        monthlyGrowth: 12.5
      })
    }
    fetchStats()
  }, []) // <-- Empty dependency array is now safe

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const statCards = [
    { icon: Package, label: 'Total Products', value: stats.products, color: 'bg-blue-500' },
    { icon: MessageSquare, label: 'New Inquiries', value: stats.inquiries, color: 'bg-green-500' },
    { icon: Users, label: 'Categories', value: stats.categories, color: 'bg-purple-500' },
    { icon: TrendingUp, label: 'Monthly Growth', value: `${stats.monthlyGrowth}%`, color: 'bg-orange-500' }
  ]

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Premium Tiles</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-secondary">Admin Dashboard</h1>
              <Button variant="outline" onClick={handleLogout} size="sm">
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <Section padding="py-8">
          <Container>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statCards.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 card-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-secondary">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                      <stat.icon className="text-white" size={24} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl p-6 card-shadow mb-8">
              <h2 className="text-xl font-bold text-secondary mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => navigate('/admin/products')}>
                  <Package size={18} className="mr-2" />
                  Manage Products
                </Button>
                <Button variant="outline" onClick={() => navigate('/admin/inquiries')}>
                  <MessageSquare size={18} className="mr-2" />
                  View Inquiries
                </Button>
                <Button variant="secondary">
                  <Plus size={18} className="mr-2" />
                  Add New Product
                </Button>
              </div>
            </div>

            {/* Recent Inquiries Preview */}
            <div className="bg-white rounded-xl p-6 card-shadow">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-secondary">Recent Inquiries</h2>
                <Button variant="ghost" size="sm" onClick={() => navigate('/admin/inquiries')}>
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-secondary">John Doe</p>
                      <p className="text-sm text-gray-500">Interested in Floor Tiles</p>
                    </div>
                    <span className="text-sm text-gray-400">2 hours ago</span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      </div>
    </>
  )
}

export default Dashboard