import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Package, Users, MessageSquare, TrendingUp, LogOut, Grid } from 'lucide-react'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import { useAuth } from '../../hooks/useAuth'
import { api } from '../../services/api'

const Dashboard = () => {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [stats, setStats] = useState({ products: 0, inquiries: 0, categories: 0, monthlyGrowth: 0 })
  const [companyStats, setCompanyStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, categories, inquiries, cStats] = await Promise.all([
          api.getProducts(),
          api.getCategories(),
          api.getInquiries(),
          api.getCompanyStats()
        ])
        setStats({
          products: products.length,
          inquiries: inquiries.filter(i => i.status === 'new').length,
          categories: categories.length,
          monthlyGrowth: 12.5
        })
        setCompanyStats(cStats)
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
    { icon: Package, label: 'Total Products', value: stats.products, bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' },
    { icon: MessageSquare, label: 'New Inquiries', value: stats.inquiries, bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' },
    { icon: Users, label: 'Categories', value: stats.categories, bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' },
    { icon: TrendingUp, label: 'Monthly Growth', value: `${stats.monthlyGrowth}%`, bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-main flex items-center justify-center">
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

      <div className="min-h-screen bg-main">
        <header className="bg-card border-b border-primary/10 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-xl sm:text-2xl font-bold text-main">Admin Dashboard</h1>
              <Button variant="outline" onClick={handleLogout} size="sm" className="border-primary/20 hover:bg-primary/5 text-primary">
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </header>

        <Section padding="py-8" bgColor="main">
          <Container>
            {/* Dynamic Company Stats Overview */}
            {companyStats && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-primary rounded-2xl p-6 md:p-8 mb-8 text-white shadow-lg"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Company Overview</h2>
                    <p className="text-white/80 text-sm">High-level metrics of your business performance</p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="border-white/30 text-white hover:bg-white/10"
                    onClick={() => navigate('/admin/company-stats')}
                  >
                    Manage Stats
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Years Experience</p>
                    <p className="text-3xl font-bold">{companyStats.experience_years}+</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Countries Served</p>
                    <p className="text-3xl font-bold">{companyStats.countries_served}+</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Total Sales</p>
                    <p className="text-3xl font-bold">${(companyStats.total_sales / 1000000).toFixed(1)}M</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Tiles Produced</p>
                    <p className="text-3xl font-bold">{(companyStats.tiles_produced / 1000000).toFixed(1)}M</p>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statCards.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-card rounded-xl p-6 border border-primary/10 card-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-primary/70 text-sm mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-main">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 ${stat.bg} ${stat.text} border ${stat.border} rounded-xl flex items-center justify-center`}>
                      <stat.icon size={24} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card rounded-xl p-6 border border-primary/10 card-shadow mb-8"
            >
              <h2 className="text-xl font-bold text-main mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <Button onClick={() => navigate('/admin/products')} className="text-sm sm:text-base">
                Manage Products
                </Button>
                <Button variant="outline" className="border-primary/20 hover:bg-primary/5 text-primary text-sm sm:text-base" onClick={() => navigate('/admin/categories')}>
                  Manage Categories
                </Button>
                <Button variant="outline" className="border-primary/20 hover:bg-primary/5 text-primary text-sm sm:text-base" onClick={() => navigate('/admin/inquiries')}>
                  View Inquiries
                </Button>
                <Button variant="outline" className="border-primary/20 hover:bg-primary/5 text-primary text-sm sm:text-base" onClick={() => navigate('/admin/company-stats')}>
                  Update Company Stats
                </Button>
              </div>
            </motion.div>
          </Container>
        </Section>
      </div>
    </>
  )
}

export default Dashboard