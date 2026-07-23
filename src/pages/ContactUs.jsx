import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    // Simulate API call
    try {
      // In production, you would send this data to your backend
      console.log('Form submitted:', formData)
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout seo={{ title: 'Contact Us - Premium Tiles', description: 'Get in touch with us for inquiries and support' }}>
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Contact" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Get in <span className="text-white/80">Touch</span>
            </h1>
            <p className="text-xl text-white/90">
              Have questions? We'd love to hear from you. Fill out the form and we'll get back to you soon.
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="bg-white rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-2">Our Address</h4>
                      <p className="text-gray-600">
                        LAXVEER CERAMIC LLP.<br />
                        Opp. Rangpar Village,<br />
                        Morbi-Jetpar Road,<br />
                        Morbi - 363 642,<br />
                        Gujarat - INDIA
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-2">Phone Numbers</h4>
                      <p className="text-gray-600">
                        <span className="font-medium">For Export:</span> +91 99248 55552<br />
                        <span className="font-medium">For Domestic:</span> +91 93596 12345
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-2">Email Addresses</h4>
                      <p className="text-gray-600">
                        <span className="font-medium">For Export:</span> export@premiumtiles.com<br />
                        <span className="font-medium">For Domestic:</span> sales@premiumtiles.com
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <Clock className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-2">Working Hours</h4>
                      <p className="text-gray-600">
                        Monday - Saturday: 9:00 AM - 6:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">Location</h3>
                <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden mb-4">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.74031097932691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle%2C%20111%208th%20Ave%2C%20New%20York%2C%20NY%2010011!5e0!3m2!1sen!2sus!4v1587654321098!5m2!1sen!2sus" 
                    width="100%" 
                    height="300" 
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Company Location"
                  />
                </div>
                <p className="text-gray-600 text-center">
                  Find us in Morbi, Gujarat - the heart of India's ceramic tile manufacturing industry
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-secondary mb-6">Send us a Message</h3>
                
                {submitStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 p-6 rounded-xl text-center"
                  >
                    <svg className="w-12 h-12 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <h4 className="text-xl font-bold text-green-700 mb-2">Thank You!</h4>
                    <p className="text-gray-600">
                      Your message has been successfully sent. We'll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : submitStatus === 'error' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-red-50 p-6 rounded-xl text-center"
                  >
                    <svg className="w-12 h-12 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h4 className="text-xl font-bold text-red-700 mb-2">Error</h4>
                    <p className="text-gray-600">
                      Something went wrong. Please try again later.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                      label="Full Name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      name="name"
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      name="email"
                    />
                    <Input
                      label="Phone Number"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 99999 99999"
                      name="phone"
                    />
                    <Input
                      label="Subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Inquiry about products"
                      required
                      name="subject"
                    />
                    <div>
                      <label className="block text-sm font-semibold text-secondary mb-2">Message</label>
                      <textarea
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Your message..."
                        rows={5}
                        required
                        name="message"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default ContactUs