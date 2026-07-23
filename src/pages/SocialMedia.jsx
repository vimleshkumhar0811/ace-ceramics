import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { Instagram, Facebook, Twitter, Youtube, Linkedin, MapPin, Phone, Mail } from 'lucide-react'

const SocialMedia = () => {
  const socialLinks = [
    { platform: 'Instagram', url: 'https://www.instagram.com/lv_granito', icon: Instagram, followers: '15.8k' },
    { platform: 'Facebook', url: 'https://www.facebook.com/Lvgraitollp', icon: Facebook, followers: '12.3k' },
    { platform: 'Twitter', url: 'https://x.com/lvgranito', icon: Twitter, followers: '8.5k' },
    { platform: 'YouTube', url: 'https://www.youtube.com/@lvgranito', icon: Youtube, followers: '4.2k' },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/company/lvgranito', icon: Linkedin, followers: '6.7k' }
  ]

  return (
    <Layout seo={{ title: 'Social Media - Premium Tiles', description: 'Follow us on social media for updates and inspiration' }}>
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Social Media" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Follow <span className="text-white/80">Us</span>
            </h1>
            <p className="text-xl text-white/90">
              Stay connected with us on social media for the latest updates, inspiration, and behind-the-scenes content
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Our Social Media
            </p>
            <h2 className="text-4xl font-bold text-secondary">
              Connect with Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
            {socialLinks.map((social, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center card-shadow"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <social.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-2">{social.platform}</h3>
                <p className="text-gray-600 mb-4">Follow us for daily updates</p>
                <a 
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:text-primary-dark font-medium"
                >
                  View Profile
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v9a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m-6-6l-6 6" />
                  </svg>
                </a>
              </motion.div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-6">Social Media Highlights</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                      <Instagram className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-2">Instagram Stories</h4>
                      <p className="text-gray-600">Follow our daily stories for behind-the-scenes content, installation tips, and product highlights</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                      <Facebook className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-2">Facebook Live</h4>
                      <p className="text-gray-600">Join our live sessions where we answer your questions and showcase new products</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                      <Youtube className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-2">YouTube Tutorials</h4>
                      <p className="text-gray-600">Watch our detailed installation guides and maintenance videos on our YouTube channel</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-6">Customer Engagement</h3>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                        <Users className="text-primary" size={24} />
                      </div>
                      <h4 className="font-bold text-secondary">Customer Showcase</h4>
                    </div>
                    <p className="text-gray-600">
                      Share your tile installations with #PremiumTiles and get featured on our social media. We love seeing how our products transform spaces!
                    </p>
                    <a 
                      href="#share" 
                      className="text-primary hover:text-primary-dark font-medium mt-4 inline-flex items-center"
                    >
                      Share Your Project
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                  <div className="bg-white p-6 rounded-xl">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                        <MapPin className="text-primary" size={24} />
                      </div>
                      <h4 className="font-bold text-secondary">Local Events</h4>
                    </div>
                    <p className="text-gray-600">
                      We organize local events and workshops in select cities. Follow us to stay updated on events near you.
                    </p>
                    <a 
                      href="#events" 
                      className="text-primary hover:text-primary-dark font-medium mt-4 inline-flex items-center"
                    >
                      Upcoming Events
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-secondary mb-4">Connect with Our Community</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of tile enthusiasts, designers, and architects who share their passion for premium tiles. 
              Be part of our growing community and get inspired!
            </p>
            <a 
              href="#community" 
              className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              Join Our Community
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default SocialMedia