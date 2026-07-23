import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Mail, Phone, User, Building, ArrowLeft } from 'lucide-react'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import { useAuth } from '../../hooks/useAuth'

const Inquiries = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [inquiries, setInquiries] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john@construction.com',
      phone: '+1 (555) 123-4567',
      company: 'Smith Construction',
      product: 'Floor Tiles',
      message: 'Interested in bulk order for residential project',
      date: '2024-01-15',
      status: 'new'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah@designstudio.com',
      phone: '+1 (555) 987-6543',
      company: 'Design Studio',
      product: 'Wall Tiles',
      message: 'Looking for modern wall tiles for commercial space',
      date: '2024-01-14',
      status: 'contacted'
    }
  ])

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin')
    }
  }, [isAuthenticated, navigate])

  return (
    <>
      <Helmet>
        <title>Manage Inquiries - Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/admin/dashboard')} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-secondary">Customer Inquiries</h1>
                <p className="text-gray-500 text-sm mt-1">Manage and respond to customer inquiries</p>
              </div>
            </div>
          </div>
        </header>

        <Section padding="py-8">
          <Container>
            <div className="space-y-4">
              {inquiries.map((inquiry, index) => (
                <motion.div
                  key={inquiry.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 card-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-secondary">{inquiry.name}</h3>
                      <p className="text-sm text-gray-500">{inquiry.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      inquiry.status === 'new' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Mail size={16} className="mr-2" />
                      {inquiry.email}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone size={16} className="mr-2" />
                      {inquiry.phone}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Building size={16} className="mr-2" />
                      {inquiry.company}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <User size={16} className="mr-2" />
                      Interested in: {inquiry.product}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 p-4 bg-gray-50 rounded-lg">{inquiry.message}</p>
                  
                  <div className="flex space-x-3">
                    <Button size="sm">Reply</Button>
                    <Button variant="outline" size="sm">Mark as Contacted</Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>
      </div>
    </>
  )
}

export default Inquiries