import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Layout from '../components/layout/Layout'
import Section, { Container, SectionHeader } from '../components/common/Section'
import { Briefcase, Building2, User, MapPin, Clock } from 'lucide-react'

const Career = () => {
  const careerOpportunities = [
    {
      id: 1,
      title: 'Tile Design Specialist',
      department: 'Product Development',
      location: 'Morbi, Gujarat',
      type: 'Full-time',
      description: 'Create innovative tile designs and patterns for our premium collections. Work with our R&D team to develop new products that meet market demands.',
      requirements: [
        'Bachelor\'s degree in Design or related field',
        '3+ years of experience in tile or ceramic design',
        'Proficiency in CAD and design software',
        'Strong understanding of materials and manufacturing processes',
        'Portfolio demonstrating creative design skills'
      ]
    },
    {
      id: 2,
      title: 'International Sales Manager',
      department: 'Sales',
      location: 'Morbi, Gujarat',
      type: 'Full-time',
      description: 'Manage our international sales portfolio and develop relationships with clients across multiple regions. Drive export growth and market expansion.',
      requirements: [
        'Bachelor\'s degree in Business or related field',
        '5+ years of experience in international sales',
        'Fluency in English and at least one other language',
        'Proven track record in export sales',
        'Understanding of international trade regulations'
      ]
    },
    {
      id: 3,
      title: 'Quality Control Engineer',
      department: 'Production',
      location: 'Morbi, Gujarat',
      type: 'Full-time',
      description: 'Ensure all products meet our high quality standards through rigorous testing and inspection processes. Implement quality improvement initiatives.',
      requirements: [
        'Bachelor\'s degree in Engineering or related field',
        '3+ years of experience in quality control',
        'Knowledge of ceramic tile manufacturing processes',
        'Familiarity with international quality standards',
        'Strong analytical and problem-solving skills'
      ]
    }
  ]

  return (
    <Layout seo={{ title: 'Career Opportunities - Premium Tiles', description: 'Join our team of passionate professionals' }}>
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920" alt="Career" className="w-full h-full object-cover" />
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Build Your <span className="text-white/80">Career</span>
            </h1>
            <p className="text-xl text-white/90">
              Join our dynamic team and grow your career with a leading manufacturer of premium tiles
            </p>
          </motion.div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Our Careers
            </p>
            <h2 className="text-4xl font-bold text-secondary">
              Join Our Team
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">About Our Company Culture</h3>
                <p className="text-gray-600 mb-4">
                  At Premium Tiles, we believe that our people are our greatest asset. We foster a culture of innovation, collaboration, and excellence where every team member can thrive and grow.
                </p>
                <p className="text-gray-600 mb-4">
                  Our company values drive everything we do:
                </p>
                <ul className="list-disc pl-6 space-y-3 text-gray-600">
                  <li><strong>Quality Excellence:</strong> We're committed to producing the highest quality products and delivering exceptional service.</li>
                  <li><strong>Continuous Improvement:</strong> We embrace innovation and constantly seek ways to improve our processes and products.</li>
                  <li><strong>Teamwork:</strong> Collaboration is at the heart of our success. We value diverse perspectives and work together to achieve common goals.</li>
                  <li><strong>Integrity:</strong> We conduct our business with honesty, transparency, and ethical practices.</li>
                  <li><strong>Customer Focus:</strong> Our customers are at the center of everything we do. We strive to exceed their expectations.</li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">Our Benefits</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-secondary mb-3">Professional Development</h4>
                    <ul className="list-disc pl-6 space-y-2 text-gray-600">
                      <li>Comprehensive onboarding program</li>
                      <li>Regular training and development opportunities</li>
                      <li>Career advancement pathways</li>
                      <li>Industry conference attendance</li>
                      <li>Professional certification support</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary mb-3">Wellbeing & Work-Life Balance</h4>
                    <ul className="list-disc pl-6 space-y-2 text-gray-600">
                      <li>Competitive salary and performance bonuses</li>
                      <li>Health, dental, and life insurance</li>
                      <li>20+ days of paid annual leave</li>
                      <li>Flexible work arrangements</li>
                      <li>Employee wellness programs</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-lg sticky top-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">Current Openings</h3>
                <div className="space-y-6">
                  {careerOpportunities.map((job, index) => (
                    <motion.div
                      key={job.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b pb-6 last:border-b-0 last:pb-0"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-secondary">{job.title}</h4>
                        <span className="bg-primary/10 text-primary text-sm px-3 py-1 rounded-full">{job.type}</span>
                      </div>
                      <p className="text-gray-600 mb-3">{job.department} • {job.location}</p>
                      <p className="text-gray-600 mb-4 line-clamp-2">{job.description}</p>
                      <a 
                        href={`#job-${job.id}`} 
                        className="text-primary hover:text-primary-dark font-medium inline-flex items-center"
                      >
                        View Details
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">How to Apply</h3>
                <p className="text-gray-600 mb-4">
                  We're always looking for talented individuals to join our team. Follow these steps to apply for a position:
                </p>
                <ol className="list-decimal pl-6 space-y-4 text-gray-600">
                  <li>
                    <strong>Review Openings:</strong> Browse our current job openings to find a position that matches your skills and interests.
                  </li>
                  <li>
                    <strong>Prepare Application:</strong> Prepare your resume and cover letter highlighting your relevant experience.
                  </li>
                  <li>
                    <strong>Submit Application:</strong> Send your application to careers@premiumtiles.com with the job title in the subject line.
                  </li>
                  <li>
                    <strong>Interview Process:</strong> If your application is selected, you'll be contacted for an interview.
                  </li>
                </ol>
                <div className="mt-6 bg-white p-6 rounded-xl">
                  <div className="flex items-center mb-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                      <Briefcase className="text-primary" size={24} />
                    </div>
                    <h4 className="font-bold text-secondary">Application Tips</h4>
                  </div>
                  <p className="text-gray-600">
                    Tailor your resume to highlight relevant experience. In your cover letter, explain why you're passionate about working with us and how you can contribute to our success.
                  </p>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">Employee Testimonials</h3>
                <div className="bg-white p-6 rounded-xl mb-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" 
                        alt="Employee" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary">Sarah Johnson</h4>
                      <p className="text-gray-600">Senior Design Specialist</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "I've been with Premium Tiles for 3 years and it's been an incredible journey. The company truly values innovation and employee growth. I've had opportunities to lead projects and develop my skills that I wouldn't have found elsewhere."
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img 
                        src="https://images.unsplash.com/photo-1534528741775-53994a697eb4?w=200" 
                        alt="Employee" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary">Michael Chen</h4>
                      <p className="text-gray-600">International Sales Manager</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "Working at Premium Tiles has given me the opportunity to grow professionally while working with a talented team. The company's global reach means I get to work with clients from all over the world, which is both challenging and rewarding."
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-secondary mb-4">Ready to Join Our Team?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We're always on the lookout for talented individuals who share our passion for quality and innovation. 
              If you're ready to grow your career with a leading manufacturer, we'd love to hear from you!
            </p>
            <a 
              href="mailto:careers@premiumtiles.com" 
              className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              Send Your Application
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

export default Career