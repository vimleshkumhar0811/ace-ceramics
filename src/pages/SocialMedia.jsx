import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import { Instagram, Facebook, Twitter, Youtube, Linkedin, MapPin, Users, ArrowRight } from 'lucide-react'
import Button from '../components/common/Button'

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
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920" alt="Social Media" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Follow <span className="text-primary">Us</span></h1>
            <p className="text-xl text-gray-300">Stay connected with us on social media for the latest updates, inspiration, and behind-the-scenes content</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Our Social Media</p>
            <h2 className="text-4xl font-bold text-white">Connect with Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {socialLinks.map((social, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-[#1e293b] rounded-2xl p-6 text-center border border-white/5 card-shadow group"
              >
                <div className="w-16 h-16 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <social.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{social.platform}</h3>
                <p className="text-primary-light font-semibold text-sm mb-4">{social.followers} Followers</p>
                <a href={social.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-primary hover:text-primary-light font-medium transition-colors">
                  View Profile <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </motion.div>
            ))}
          </div>

          <div className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 card-shadow mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Social Media Highlights</h3>
                <div className="space-y-6">
                  {[
                    { icon: Instagram, title: 'Instagram Stories', desc: 'Follow our daily stories for behind-the-scenes content, installation tips, and product highlights' },
                    { icon: Facebook, title: 'Facebook Live', desc: 'Join our live sessions where we answer your questions and showcase new products' },
                    { icon: Youtube, title: 'YouTube Tutorials', desc: 'Watch our detailed installation guides and maintenance videos on our YouTube channel' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-12 h-12 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                        <item.icon className="text-primary" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">{item.title}</h4>
                        <p className="text-gray-400 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Customer Engagement</h3>
                <div className="space-y-6">
                  <div className="bg-[#0f172a] p-6 rounded-xl border border-white/5">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center mr-4">
                        <Users className="text-primary" size={24} />
                      </div>
                      <h4 className="font-bold text-white">Customer Showcase</h4>
                    </div>
                    <p className="text-gray-400 text-sm mb-4">Share your tile installations with #PremiumTiles and get featured on our social media. We love seeing how our products transform spaces!</p>
                    <a href="#share" className="text-primary hover:text-primary-light font-medium inline-flex items-center text-sm">Share Your Project <ArrowRight className="w-4 h-4 ml-1" /></a>
                  </div>
                  <div className="bg-[#0f172a] p-6 rounded-xl border border-white/5">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center mr-4">
                        <MapPin className="text-primary" size={24} />
                      </div>
                      <h4 className="font-bold text-white">Local Events</h4>
                    </div>
                    <p className="text-gray-400 text-sm mb-4">We organize local events and workshops in select cities. Follow us to stay updated on events near you.</p>
                    <a href="#events" className="text-primary hover:text-primary-light font-medium inline-flex items-center text-sm">Upcoming Events <ArrowRight className="w-4 h-4 ml-1" /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Connect with Our Community</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Join thousands of tile enthusiasts, designers, and architects who share their passion for premium tiles. Be part of our growing community and get inspired!</p>
            <Button size="lg">Join Our Community <ArrowRight size={18} className="ml-2" /></Button>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default SocialMedia