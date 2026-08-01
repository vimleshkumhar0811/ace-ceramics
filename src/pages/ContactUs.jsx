import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import { api } from '../services/api'

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    try {
      // Extract product interest from subject or set to general
      const productInterest = formData.subject.toLowerCase().includes('product') ? formData.subject : 'General Inquiry'
      
      await api.submitInquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: null, // No company field in public form
        product_interest: productInterest,
        message: formData.message
      })
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (error) {
      console.error('Failed to submit inquiry:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout seo={{ title: 'Contact Us - Premium Tiles', description: 'Get in touch with us for inquiries and support' }}>
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Contact" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-6">Get in <span className="text-primary">Touch</span></h1>
            <p className="text-xl text-primary/70">Have questions? We'd love to hear from you. Fill out the form and we'll get back to you soon.</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-card rounded-2xl p-8 mb-8 border border-primary/10 card-shadow">
                <h3 className="text-2xl font-bold text-main mb-6">Contact Information</h3>
                <div className="space-y-6">
                  {[
                    { icon: MapPin, title: 'Our Address', lines: ['LAXVEER CERAMIC LLP.', 'Opp. Rangpar Village, Morbi-Jetpar Road,', 'Morbi - 363 642, Gujarat - INDIA'] },
                    { icon: Phone, title: 'Phone Numbers', lines: ['For Export: +91 99248 55552', 'For Domestic: +91 93596 12345'] },
                    { icon: Mail, title: 'Email Addresses', lines: ['For Export: export@premiumtiles.com', 'For Domestic: sales@premiumtiles.com'] },
                    { icon: Clock, title: 'Working Hours', lines: ['Monday - Saturday: 9:00 AM - 6:00 PM', 'Sunday: Closed'] }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                        <item.icon className="text-primary" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-main mb-1">{item.title}</h4>
                        {item.lines.map((line, j) => (
                          <p key={j} className="text-primary/70 text-sm">{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-card rounded-2xl p-8 border border-primary/10 card-shadow">
                <h3 className="text-2xl font-bold text-main mb-6">Location</h3>
                <div className="rounded-xl overflow-hidden mb-4 border border-primary/10">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.74031097932691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle%2C%20111%208th%20Ave%2C%20New%20York%2C%20NY%2010011!5e0!3m2!1sen!2sus!4v1587654321098!5m2!1sen!2sus" width="100%" height="300" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="Company Location" className="grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <p className="text-primary/70 text-center text-sm">Find us in Morbi, Gujarat - the heart of India's ceramic tile manufacturing industry</p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-card rounded-2xl p-8 border border-primary/10 card-shadow h-full">
                <h3 className="text-2xl font-bold text-main mb-6">Send us a Message</h3>
                
                <AnimatePresence mode="wait">
                  {submitStatus === 'success' ? (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-primary/10 border border-primary/20 p-8 rounded-xl text-center">
                      <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-primary mb-2">Thank You!</h4>
                      <p className="text-primary/80">Your message has been successfully sent. We'll get back to you within 24 hours.</p>
                    </motion.div>
                  ) : submitStatus === 'error' ? (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-primary/10 border border-primary/20 p-8 rounded-xl text-center">
                      <AlertCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-primary mb-2">Error</h4>
                      <p className="text-primary/80">Something went wrong. Please try again later.</p>
                    </motion.div>
                  ) : (
                    <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="space-y-6">
                      <Input label="Full Name" type="text" value={formData.name} onChange={handleChange} placeholder="John Doe" required name="name" />
                      <Input label="Email Address" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required name="email" />
                      <Input label="Phone Number" type="tel" value={formData.phone} onChange={handleChange} placeholder="+91 99999 99999" name="phone" />
                      <Input label="Subject" type="text" value={formData.subject} onChange={handleChange} placeholder="Inquiry about products" required name="subject" />
                      <div>
                        <label className="block text-sm font-semibold text-main mb-2">Message <span className="text-primary/60">*</span></label>
                        <textarea value={formData.message} onChange={handleChange} placeholder="Your message..." rows={5} required name="message" className="w-full px-4 py-3 bg-input border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-main placeholder-primary/50 transition-all resize-none" />
                      </div>
                      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : (
                          <span className="flex items-center justify-center gap-2">
                            <Send size={18} /> Send Message
                          </span>
                        )}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default ContactUs