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
  Plus
} from 'lucide-react'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import { useAuth } from '../../hooks/useAuth'
import { api } from '../../services/api'

const Dashboard = () => {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [stats, setStats] = useState({
    products: 0,
    inquiries: 0,
    categories: 0,
    monthlyGrowth: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, categories, inquiries] = await Promise.all([
          api.getProducts(),
          api.getCategories(),
          api.getInquiries()
        ])
        setStats({
          products: products.length,
          inquiries: inquiries.filter(i => i.status === 'new').length,
          categories: categories.length,
          monthlyGrowth: 12.5
        })
      } catch (err) {
        console.error('Failed to fetch dashboard stats:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const statCards = [
    { icon: Package, label: 'Total Products', value: stats.products, color: 'bg-blue-500/20 text-blue-400', border: 'border-blue-500/30' },
    { icon: MessageSquare, label: 'New Inquiries', value: stats.inquiries, color: 'bg-green-500/20 text-green-400', border: 'border-green-500/30' },
    { icon: Users, label: 'Categories', value: stats.categories, color: 'bg-purple-500/20 text-purple-400', border: 'border-purple-500/30' },
    { icon: TrendingUp, label: 'Monthly Growth', value: `${stats.monthlyGrowth}%`, color: 'bg-orange-500/20 text-orange-400', border: 'border-orange-500/30' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Premium Tiles</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-[#0f172a]">
        {/* Header */}
        <header className="bg-[#1e293b] border-b border-white/10 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
              <Button variant="outline" onClick={handleLogout} size="sm" className="border-white/10 hover:bg-white/10">
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <Section padding="py-8" bgColor="main">
          <Container>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statCards.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-[#1e293b] rounded-xl p-6 border border-white/5 card-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-white">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 ${stat.color} border ${stat.border} rounded-xl flex items-center justify-center`}>
                      <stat.icon size={24} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#1e293b] rounded-xl p-6 border border-white/5 card-shadow mb-8"
            >
              <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => navigate('/admin/products')}>
                  <Package size={18} className="mr-2" />
                  Manage Products
                </Button>
                <Button variant="outline" className="border-white/10 hover:bg-white/10" onClick={() => navigate('/admin/inquiries')}>
                  <MessageSquare size={18} className="mr-2" />
                  View Inquiries
                </Button>
                <Button variant="secondary" className="bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30">
                  <Plus size={18} className="mr-2" />
                  Add New Product
                </Button>
              </div>
            </motion.div>

            {/* Recent Inquiries Preview */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-[#1e293b] rounded-xl p-6 border border-white/5 card-shadow"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Recent Inquiries</h2>
                <Button variant="ghost" size="sm" onClick={() => navigate('/admin/inquiries')} className="text-primary hover:text-primary-light">
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <motion.div 
                    key={item}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-4 bg-[#0f172a] rounded-lg border border-white/5 hover:border-primary/30 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-white">John Doe</p>
                      <p className="text-sm text-gray-400">Interested in Floor Tiles</p>
                    </div>
                    <span className="text-sm text-gray-500">2 hours ago</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Container>
        </Section>
      </div>
    </>
  )
}

export default Dashboard