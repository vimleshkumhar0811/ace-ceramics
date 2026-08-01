import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Save, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import { api } from '../../services/api'

const CompanyStats = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await api.getCompanyStats()
        if (data) {
          setStats(data)
        } else {
          // Initialize with empty strings for all fields
          setStats({
            experience_years: '',
            total_products: '',
            total_categories: '',
            countries_served: '',
            total_exports: '',
            tiles_produced: '',
            total_sales: '',
            total_profit: '',
            total_loss: ''
          })
        }
      } catch (err) {
        console.error('Failed to fetch company stats:', err)
        setMessage({ type: 'error', text: 'Failed to load data. Please try again.' })
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    // Allow empty strings - don't convert to 0 yet
    setStats(prev => {
      if (!prev) return prev
      return {
        ...prev,
        [name]: value
      }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage({ type: '', text: '' })

    try {
      // Convert empty strings to 0 before saving to database
      const dataToSave = {}
      Object.keys(stats).forEach(key => {
        const value = stats[key]
        dataToSave[key] = value === '' || value === null ? 0 : Number(value)
      })

      console.log('Submitting stats (converted empty to 0):', dataToSave)
      await api.updateCompanyStats(dataToSave)
      setMessage({ type: 'success', text: 'Company statistics updated successfully!' })
      
      // Refresh the data to show the saved values
      const refreshedData = await api.getCompanyStats()
      if (refreshedData) setStats(refreshedData)
      
    } catch (err) {
      console.error('Failed to update company stats:', err)
      setMessage({ type: 'error', text: 'Failed to update statistics. Please check console.' })
    } finally {
      setSaving(false)
    }
  }

  if (loading || !stats) {
    return (
      <div className="min-h-screen bg-main flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    )
  }

  // Reusable input renderer to ensure consistency and editability
  const renderInput = (label, name, type = 'number') => (
    <div>
      <label className="block text-sm font-semibold text-main mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={stats[name] ?? ''} // Show empty string if null/undefined
        onChange={handleChange}
        className="w-full px-4 py-3 bg-input border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-main placeholder-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={saving}
        placeholder="0" // Optional: show 0 as placeholder when empty
      />
    </div>
  )

  return (
    <>
      <Helmet>
        <title>Manage Company Stats - Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-main">
        <header className="bg-card border-b border-primary/10 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/admin/dashboard')} className="p-2 hover:bg-primary/5 rounded-lg text-primary/70 hover:text-main transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-main">Manage Company Statistics</h1>
                <p className="text-primary/70 text-sm mt-1">Update the metrics displayed on the homepage</p>
              </div>
            </div>
          </div>
        </header>

        <Section padding="py-8" bgColor="main">
          <Container>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl p-6 md:p-8 border border-primary/10 card-shadow max-w-4xl mx-auto"
            >
              {message.text && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                    message.type === 'success' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
                  }`}
                >
                  {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                  <span className="font-medium">{message.text}</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Section 1: Core Metrics */}
                <div>
                  <h3 className="text-lg font-bold text-main mb-4 pb-2 border-b border-primary/10">Core Business Metrics</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {renderInput('Years of Experience', 'experience_years')}
                    {renderInput('Total Products', 'total_products')}
                    {renderInput('Total Categories', 'total_categories')}
                    {renderInput('Countries Served', 'countries_served')}
                  </div>
                </div>

                {/* Section 2: Production & Sales */}
                <div>
                  <h3 className="text-lg font-bold text-main mb-4 pb-2 border-b border-primary/10">Production & Financials</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {renderInput('Tiles Produced (Total)', 'tiles_produced')}
                    {renderInput('Total Exports', 'total_exports')}
                    {renderInput('Total Sales ($)', 'total_sales')}
                    {renderInput('Total Profit ($)', 'total_profit')}
                    {renderInput('Total Loss ($)', 'total_loss')}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-primary/10">
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="border-primary/20 text-primary hover:bg-primary/5 flex-1"
                    onClick={() => navigate('/admin/dashboard')}
                    disabled={saving}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="flex-1"
                    disabled={saving}
                  >
                    {saving ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Saving...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Save size={18} /> Save Changes
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </Container>
        </Section>
      </div>
    </>
  )
}

export default CompanyStats