import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Mail, Phone, User, Building, ArrowLeft } from 'lucide-react'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import { useAuth } from '../../hooks/useAuth'
import { api } from '../../services/api'

const Inquiries = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin')
      return
    }
    
    const fetchInquiries = async () => {
      try {
        const data = await api.getInquiries()
        setInquiries(data)
      } catch (err) {
        console.error('Failed to fetch inquiries:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchInquiries()
  }, [isAuthenticated, navigate])

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await api.updateInquiryStatus(id, newStatus)
      setInquiries(prev => 
        prev.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq)
      )
    } catch (err) {
      console.error('Failed to update inquiry status:', err)
    }
  }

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
        <title>Manage Inquiries - Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-[#0f172a]">
        <header className="bg-[#1e293b] border-b border-white/10 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/admin/dashboard')} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Customer Inquiries</h1>
                <p className="text-gray-400 text-sm mt-1">Manage and respond to customer inquiries</p>
              </div>
            </div>
          </div>
        </header>

        <Section padding="py-8" bgColor="main">
          <Container>
            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <div className="text-center py-12 bg-[#1e293b] rounded-xl border border-white/5">
                  <p className="text-gray-400">No inquiries found.</p>
                </div>
              ) : (
                inquiries.map((inquiry, index) => (
                  <motion.div
                    key={inquiry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#1e293b] rounded-xl p-6 border border-white/5 card-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white">{inquiry.name}</h3>
                        <p className="text-sm text-gray-400">{new Date(inquiry.created_at).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${
                        inquiry.status === 'new' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}>
                        {inquiry.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center text-gray-300">
                        <Mail size={16} className="mr-2 text-primary" />
                        {inquiry.email}
                      </div>
                      <div className="flex items-center text-gray-300">
                        <Phone size={16} className="mr-2 text-primary" />
                        {inquiry.phone || 'N/A'}
                      </div>
                      <div className="flex items-center text-gray-300">
                        <Building size={16} className="mr-2 text-primary" />
                        {inquiry.company || 'N/A'}
                      </div>
                      <div className="flex items-center text-gray-300">
                        <User size={16} className="mr-2 text-primary" />
                        Interested in: {inquiry.product_interest || 'General'}
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-6 p-4 bg-[#0f172a] rounded-lg border border-white/5">{inquiry.message}</p>
                    
                    <div className="flex space-x-3">
                      <Button size="sm">Reply via Email</Button>
                      {inquiry.status === 'new' && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-white/10 hover:bg-white/10"
                          onClick={() => handleStatusUpdate(inquiry.id, 'contacted')}
                        >
                          Mark as Contacted
                        </Button>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </Container>
        </Section>
      </div>
    </>
  )
}

export default Inquiries