import { motion } from 'framer-motion'
import { Zap, Users, CreditCard, Layout, Cloud, BarChart3 } from 'lucide-react'

const services = [
  {
    icon: <Zap size={24} color="#6366F1" />,
    title: 'Workflow Automation',
    desc: 'Reduce manual tasks with smart process automation designed to save you time and money.',
    className: 'card-wide'
  },
  {
    icon: <Users size={24} color="#8B5CF6" />,
    title: 'Customer Management',
    desc: 'Manage leads, clients, and follow-ups easily with our intuitive CRM tools.'
  },
  {
    icon: <CreditCard size={24} color="#3B82F6" />,
    title: 'Payment Integration',
    desc: 'Industry standard support for Razorpay & Stripe integration out of the box.'
  },
  {
    icon: <BarChart3 size={24} color="#F59E0B" />,
    title: 'Analytics & Reporting',
    desc: 'Real-time dashboards to track performance and make data-driven decisions.',
    className: 'card-wide'
  },
  {
    icon: <Layout size={24} color="#10B981" />,
    title: 'Custom Web Applications',
    desc: 'Tailored SaaS platforms built specifically for your unique industry workflow.'
  },
  {
    icon: <Cloud size={24} color="#6366F1" />,
    title: 'Cloud Infrastructure',
    desc: 'Reliable, scalable hosting and API architecture that grows with your business.'
  }
]

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-label">Everything Your Business Needs</span>
          <h2 className="section-title">One Platform, Endless Possibilities</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            We provide the tools you need to automate your business processes and scale your operations without the complexity.
          </p>
        </div>

        <div className="features-grid">
          {services.map((item, i) => (
            <motion.div 
              key={item.title}
              className={`glass-card feature-card ${item.className || ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ padding: '40px' }}
            >
              <div className="icon-circle" style={{ marginBottom: '24px' }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .card-wide {
          grid-column: span 1;
        }
        @media (min-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: auto auto;
          }
        }
        @media (max-width: 1023px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}} />
    </section>
  )
}
