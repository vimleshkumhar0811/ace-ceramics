import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { Calendar, MapPin, Building2, Users } from 'lucide-react'

const EventsExhibition = () => {
  const events = [
    {
      id: 1,
      title: 'Ceramic Tile Expo 2024',
      date: 'August 15-18, 2024',
      location: 'Dubai International Exhibition Center',
      description: 'Join us at the largest ceramic tile exhibition in the Middle East, showcasing our latest collections and innovations.',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600'
    },
    {
      id: 2,
      title: 'International Building Show',
      date: 'October 22-25, 2024',
      location: 'Las Vegas Convention Center',
      description: 'Experience our premium tile collections at the leading construction and building exhibition in North America.',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600'
    },
    {
      id: 3,
      title: 'EuroConstruct 2024',
      date: 'November 10-13, 2024',
      location: 'Frankfurt Exhibition Center',
      description: 'Discover our European collections and meet our design team at this prestigious construction exhibition.',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600'
    }
  ]

  return (
    <Layout seo={{ title: 'Events & Exhibitions - Premium Tiles', description: 'Upcoming trade shows and exhibitions' }}>
      <section className="relative py-32 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920" alt="Events" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Events & <span className="text-primary">Exhibitions</span>
            </h1>
            <p className="text-xl text-gray-300">
              Join us at upcoming trade shows and exhibitions worldwide
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Our Upcoming Events
            </p>
            <h2 className="text-4xl font-bold text-secondary">
              Global Trade Shows
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden card-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                    <p className="text-gray-300">{event.date}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <MapPin className="text-primary mr-2" size={20} />
                    <span className="text-gray-600">{event.location}</span>
                  </div>
                  <p className="text-gray-600 mb-6 line-clamp-3">{event.description}</p>
                  <a 
                    href="#register" 
                    className="inline-flex items-center text-primary hover:text-primary-dark font-medium"
                  >
                    Register Now
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">Why Attend Our Exhibitions?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">See our latest collections before they hit the market</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Meet our design team and discuss custom requirements</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Get exclusive exhibition discounts on orders</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">Network with industry professionals and clients</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">Our Exhibition History</h3>
                <div className="space-y-6">
                  <div className="border-l-4 border-primary pl-4 py-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-secondary">Ceramic Expo 2023</h4>
                      <span className="text-gray-500 text-sm">June 2023</span>
                    </div>
                    <p className="text-gray-600 mt-1">Dubai, UAE - Over 500 visitors and 80+ potential clients</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4 py-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-secondary">International Building Show 2023</h4>
                      <span className="text-gray-500 text-sm">October 2023</span>
                    </div>
                    <p className="text-gray-600 mt-1">Las Vegas, USA - 25% increase in leads compared to previous year</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4 py-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-secondary">EuroConstruct 2023</h4>
                      <span className="text-gray-500 text-sm">November 2023</span>
                    </div>
                    <p className="text-gray-600 mt-1">Frankfurt, Germany - Awarded 'Best New Product' for our 1200x1800 mm collection</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-secondary mb-4">Want to Meet Us at an Event?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We're always looking to expand our presence at global trade shows. If you'd like to see us at a specific event, let us know!
            </p>
            <a 
              href="/contact-us" 
              className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              Suggest an Event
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

export default EventsExhibition