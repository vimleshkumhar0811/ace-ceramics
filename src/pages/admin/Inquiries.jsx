import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Mail, Phone, User, Building, ArrowLeft, Trash2, CheckCircle } from 'lucide-react'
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
      setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq))
    } catch (err) {
      console.error('Failed to update inquiry status:', err)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this inquiry? This action cannot be undone.')) {
      try {
        await api.deleteInquiry(id)
        setInquiries(prev => prev.filter(inq => inq.id !== id))
      } catch (err) {
        console.error('Failed to delete inquiry:', err)
        alert('Failed to delete inquiry. Please try again.')
      }
    }
  }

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
        <title>Manage Inquiries - Admin</title>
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
                <h1 className="text-xl sm:text-2xl font-bold text-main">Customer Inquiries</h1>
                <p className="text-primary/70 text-sm mt-1">Manage and respond to customer inquiries</p>
              </div>
            </div>
          </div>
        </header>

        <Section padding="py-8" bgColor="main">
          <Container>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-xl border border-primary/10 card-shadow overflow-hidden"
            >
              {inquiries.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-primary/70 text-lg">No inquiries found.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1000px]">
                    <thead className="bg-main border-b border-primary/10">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Customer</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Contact Info</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Subject</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Message</th>
                        <th className="px-6 py-4 text-right text-xs font-semibold text-primary/70 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/10">
                      {inquiries.map((inquiry, index) => (
                        <motion.tr 
                          key={inquiry.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="hover:bg-primary/5 transition-colors"
                        >
                          {/* Name & Date */}
                          <td className="px-6 py-4 align-top">
                            <p className="font-semibold text-main">{inquiry.name}</p>
                            <p className="text-xs text-primary/60 mt-1">
                              {new Date(inquiry.created_at).toLocaleDateString()}
                            </p>
                          </td>

                          {/* Email & Phone */}
                          <td className="px-6 py-4 align-top">
                            <div className="flex items-center gap-2 text-sm text-main mb-1">
                              <Mail size={14} className="text-primary flex-shrink-0" />
                              <span className="truncate max-w-[150px]" title={inquiry.email}>{inquiry.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-primary/70">
                              <Phone size={14} className="text-primary flex-shrink-0" />
                              <span>{inquiry.phone || 'N/A'}</span>
                            </div>
                            {inquiry.company && (
                              <div className="flex items-center gap-2 text-xs text-primary/60 mt-1">
                                <Building size={12} className="flex-shrink-0" />
                                <span className="truncate max-w-[150px]">{inquiry.company}</span>
                              </div>
                            )}
                          </td>

                          {/* Subject / Product Interest */}
                          <td className="px-6 py-4 align-top">
                            <span className="inline-block px-3 py-1 bg-primary/5 text-primary rounded-lg text-xs font-medium border border-primary/10">
                              {inquiry.product_interest || 'General Inquiry'}
                            </span>
                          </td>

                          {/* Message (Truncated) */}
                          <td className="px-6 py-4 align-top">
                            <p className="text-sm text-primary/70 line-clamp-2 max-w-xs" title={inquiry.message}>
                              {inquiry.message}
                            </p>
                          </td>


                          {/* Actions */}
                          <td className="px-6 py-4 align-top text-right">
                            <div className="flex justify-end items-center gap-2">
                              <button
                                onClick={() => handleDelete(inquiry.id)}
                                className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                title="Delete inquiry"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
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

export default Inquiries