import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import { Calendar, MapPin, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'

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
      <section className="relative py-32 bg-main overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920" alt="Events" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-main mb-6">
              Events & <span className="text-primary">Exhibitions</span>
            </h1>
            <p className="text-xl text-primary/70">Join us at upcoming trade shows and exhibitions worldwide</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Our Upcoming Events</p>
            <h2 className="text-4xl font-bold text-main">Global Trade Shows</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card rounded-2xl overflow-hidden border border-primary/10 card-shadow group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 -mt-8 relative z-10">
                    <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                    <p className="text-white/80 text-sm flex items-center gap-2"><Calendar size={14} /> {event.date}</p>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <div className="flex items-center mb-4 text-primary/80">
                    <MapPin className="text-primary mr-2 flex-shrink-0" size={18} />
                    <span className="text-sm">{event.location}</span>
                  </div>
                  <p className="text-primary/70 mb-6 line-clamp-3 text-sm">{event.description}</p>
                  <a href="#register" className="inline-flex items-center text-primary hover:text-primary-dark font-medium transition-colors">
                    Register Now <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-card rounded-2xl p-8 border border-primary/10 card-shadow mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-main mb-4">Why Attend Our Exhibitions?</h3>
                <ul className="space-y-4">
                  {['See our latest collections before they hit the market', 'Meet our design team and discuss custom requirements', 'Get exclusive exhibition discounts on orders', 'Network with industry professionals and clients'].map((item, i) => (
                    <li key={i} className="flex items-start text-primary/80">
                      <svg className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-main mb-4">Our Exhibition History</h3>
                <div className="space-y-6">
                  {[
                    { title: 'Ceramic Expo 2023', date: 'June 2023', desc: 'Dubai, UAE - Over 500 visitors and 80+ potential clients' },
                    { title: 'International Building Show 2023', date: 'October 2023', desc: 'Las Vegas, USA - 25% increase in leads compared to previous year' },
                    { title: 'EuroConstruct 2023', date: 'November 2023', desc: 'Frankfurt, Germany - Awarded Best New Product' }
                  ].map((item, i) => (
                    <div key={i} className="border-l-2 border-primary pl-4 py-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-main">{item.title}</h4>
                        <span className="text-primary/60 text-sm">{item.date}</span>
                      </div>
                      <p className="text-primary/70 mt-1 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-main mb-4">Want to Meet Us at an Event?</h3>
            <p className="text-primary/70 mb-8 max-w-2xl mx-auto">We're always looking to expand our presence at global trade shows. If you'd like to see us at a specific event, let us know!</p>
            <Link to="/contact-us">
              <Button size="lg">Suggest an Event <ArrowRight size={18} className="ml-2" /></Button>
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default EventsExhibition