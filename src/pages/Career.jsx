import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container } from '../components/common/Section'
import { Briefcase, Building2, User, MapPin, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'

const Career = () => {
  const careerOpportunities = [
    {
      id: 1,
      title: 'Tile Design Specialist',
      department: 'Product Development',
      location: 'Morbi, Gujarat',
      type: 'Full-time',
      description: 'Create innovative tile designs and patterns for our premium collections. Work with our R&D team to develop new products that meet market demands.',
      requirements: ['Bachelor\'s degree in Design or related field', '3+ years of experience in tile or ceramic design', 'Proficiency in CAD and design software', 'Strong understanding of materials and manufacturing processes']
    },
    {
      id: 2,
      title: 'International Sales Manager',
      department: 'Sales',
      location: 'Morbi, Gujarat',
      type: 'Full-time',
      description: 'Manage our international sales portfolio and develop relationships with clients across multiple regions. Drive export growth and market expansion.',
      requirements: ['Bachelor\'s degree in Business or related field', '5+ years of experience in international sales', 'Fluency in English and at least one other language', 'Proven track record in export sales']
    },
    {
      id: 3,
      title: 'Quality Control Engineer',
      department: 'Production',
      location: 'Morbi, Gujarat',
      type: 'Full-time',
      description: 'Ensure all products meet our high quality standards through rigorous testing and inspection processes. Implement quality improvement initiatives.',
      requirements: ['Bachelor\'s degree in Engineering or related field', '3+ years of experience in quality control', 'Knowledge of ceramic tile manufacturing processes', 'Familiarity with international quality standards']
    }
  ]

  return (
    <Layout seo={{ title: 'Career Opportunities - Premium Tiles', description: 'Join our team of passionate professionals' }}>
      <section className="relative py-32 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920" alt="Career" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Build Your <span className="text-primary">Career</span></h1>
            <p className="text-xl text-gray-300">Join our dynamic team and grow your career with a leading manufacturer of premium tiles</p>
          </motion.div>
        </Container>
      </section>

      <Section bgColor="main">
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Our Careers</p>
            <h2 className="text-4xl font-bold text-white">Join Our Team</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 card-shadow">
                <h3 className="text-2xl font-bold text-white mb-6">About Our Company Culture</h3>
                <p className="text-gray-300 mb-4">At Premium Tiles, we believe that our people are our greatest asset. We foster a culture of innovation, collaboration, and excellence where every team member can thrive and grow.</p>
                <ul className="list-disc pl-6 space-y-3 text-gray-300">
                  <li><strong className="text-white">Quality Excellence:</strong> We're committed to producing the highest quality products and delivering exceptional service.</li>
                  <li><strong className="text-white">Continuous Improvement:</strong> We embrace innovation and constantly seek ways to improve our processes and products.</li>
                  <li><strong className="text-white">Teamwork:</strong> Collaboration is at the heart of our success. We value diverse perspectives.</li>
                  <li><strong className="text-white">Integrity:</strong> We conduct our business with honesty, transparency, and ethical practices.</li>
                </ul>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 card-shadow">
                <h3 className="text-2xl font-bold text-white mb-6">Our Benefits</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-primary mb-3 flex items-center gap-2"><Briefcase size={18} /> Professional Development</h4>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300 text-sm">
                      <li>Comprehensive onboarding program</li>
                      <li>Regular training and development opportunities</li>
                      <li>Career advancement pathways</li>
                      <li>Industry conference attendance</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-3 flex items-center gap-2"><User size={18} /> Wellbeing & Work-Life Balance</h4>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300 text-sm">
                      <li>Competitive salary and performance bonuses</li>
                      <li>Health, dental, and life insurance</li>
                      <li>20+ days of paid annual leave</li>
                      <li>Flexible work arrangements</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 card-shadow sticky top-24">
                <h3 className="text-2xl font-bold text-white mb-6">Current Openings</h3>
                <div className="space-y-6">
                  {careerOpportunities.map((job, index) => (
                    <motion.div key={job.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="border-b border-white/10 pb-6 last:border-b-0 last:pb-0">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-white">{job.title}</h4>
                        <span className="bg-primary/20 text-primary-light text-xs px-3 py-1 rounded-full border border-primary/30">{job.type}</span>
                      </div>
                      <p className="text-gray-400 text-sm mb-3 flex items-center gap-2"><Building2 size={14} /> {job.department} • <MapPin size={14} /> {job.location}</p>
                      <p className="text-gray-300 text-sm mb-4 line-clamp-2">{job.description}</p>
                      <a href={`#job-${job.id}`} className="text-primary hover:text-primary-light font-medium inline-flex items-center text-sm">
                        View Details <ArrowRight className="w-4 h-4 ml-1" />
                      </a>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 card-shadow mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">How to Apply</h3>
                <p className="text-gray-300 mb-4">We're always looking for talented individuals to join our team. Follow these steps to apply for a position:</p>
                <ol className="list-decimal pl-6 space-y-4 text-gray-300">
                  <li><strong className="text-white">Review Openings:</strong> Browse our current job openings to find a position that matches your skills.</li>
                  <li><strong className="text-white">Prepare Application:</strong> Prepare your resume and cover letter highlighting your relevant experience.</li>
                  <li><strong className="text-white">Submit Application:</strong> Send your application to careers@premiumtiles.com.</li>
                  <li><strong className="text-white">Interview Process:</strong> If your application is selected, you'll be contacted for an interview.</li>
                </ol>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Employee Testimonials</h3>
                <div className="bg-[#0f172a] p-6 rounded-xl border border-white/5 mb-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border border-white/10">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" alt="Employee" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Sarah Johnson</h4>
                      <p className="text-gray-400 text-sm">Senior Design Specialist</p>
                    </div>
                  </div>
                  <p className="text-gray-300 italic text-sm">"I've been with Premium Tiles for 3 years and it's been an incredible journey. The company truly values innovation and employee growth."</p>
                </div>
                <div className="bg-[#0f172a] p-6 rounded-xl border border-white/5">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border border-white/10">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a697eb4?w=200" alt="Employee" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Michael Chen</h4>
                      <p className="text-gray-400 text-sm">International Sales Manager</p>
                    </div>
                  </div>
                  <p className="text-gray-300 italic text-sm">"Working at Premium Tiles has given me the opportunity to grow professionally while working with a talented team."</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Join Our Team?</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">We're always on the lookout for talented individuals who share our passion for quality and innovation.</p>
            <Link to="/contact-us">
              <Button size="lg">
                Send Your Application
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  )
}

export default Career