import { motion } from 'framer-motion'
import { Rocket, Shield, MapPin, Headphones } from 'lucide-react'

const features = [
  {
    icon: <Rocket size={24} />,
    title: 'Affordable Subscription Model',
    desc: 'Access enterprise-level tools at simple SMB pricing with no hidden costs.'
  },
  {
    icon: <MapPin size={24} />,
    title: 'Built for Indian Businesses',
    desc: 'Local payment support and Hindi-friendly interfaces for maximum ease of use.'
  },
  {
    icon: <Shield size={24} />,
    title: 'Secure & Scalable',
    desc: 'Cloud-native, data-safe architecture designed to grow seamlessly with you.'
  },
  {
    icon: <Headphones size={24} />,
    title: 'Dedicated Human Support',
    desc: 'Real engineers and dedicated agents available when you need actual help.'
  }
]

export default function WhyUs() {
  return (
    <section id="why-us" className="section" style={{ backgroundColor: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="section-title">Why Choose Silawat Tech?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            We're more than just software. We're your partner in scaling your business dreams.
          </p>
        </div>

        <div className="grid-2">
          {features.map((f, i) => (
            <motion.div 
              key={f.title}
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ padding: '32px', display: 'flex', gap: '24px' }}
            >
              <div className="icon-circle" style={{ color: 'var(--primary)' }}>{f.icon}</div>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
