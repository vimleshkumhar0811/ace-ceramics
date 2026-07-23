import { useState } from 'react'
import { motion } from 'framer-motion'
import Input from '../common/Input'
import Button from '../common/Button'
import { api } from '../../services/api'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    product: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      await api.submitInquiry(formData)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', company: '', message: '', product: '' })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
          required
          icon={null}
        />
        <Input
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="john@example.com"
          required
          icon={null}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 123-4567"
          icon={null}
        />
        <Input
          label="Company Name"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Your Company"
          icon={null}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          Product Interest
        </label>
        <select
          name="product"
          value={formData.product}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-[#1e293b] border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
        >
          <option value="">Select a product category</option>
          <option value="floor-tiles">Floor Tiles</option>
          <option value="wall-tiles">Wall Tiles</option>
          <option value="porcelain-tiles">Porcelain Tiles</option>
          <option value="ceramic-tiles">Ceramic Tiles</option>
          <option value="outdoor-tiles">Outdoor Tiles</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          Message <span className="text-red-400">*</span>
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your requirements..."
          rows={5}
          required
          className="w-full px-4 py-3 bg-[#1e293b] border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white resize-none"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
      </Button>

      {submitStatus === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-[#1e293b] text-green-400 border border-green-500/20 rounded-lg"
        >
          Thank you! Your inquiry has been submitted successfully. We'll get back to you soon.
        </motion.div>
      )}

      {submitStatus === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-[#1e293b] text-red-400 border border-red-500/20 rounded-lg"
        >
          Something went wrong. Please try again later.
        </motion.div>
      )}
    </motion.form>
  )
}

export default ContactForm