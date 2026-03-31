import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '₹0',
    desc: 'Basic features for startups.',
    features: ['Up to 1 user', 'Limited integrations', 'Basic analytics', 'Community support'],
    cta: 'Start Free',
    popular: false
  },
  {
    name: 'Growth',
    price: '₹999',
    period: '/mo',
    desc: 'Full features for growing teams.',
    features: ['Up to 5 users', 'Priority support', 'Advanced analytics', 'Full API access', 'Custom workflows'],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'For large organizations.',
    features: ['Unlimited users', 'Custom integrations', 'Dedicated support', 'On-premise option'],
    cta: 'Contact Sales',
    popular: false
  }
]

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section id="pricing" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-label">Pricing</span>
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginTop: '24px' }}>
            <span style={{ color: !isYearly ? 'white' : 'var(--text-muted)', fontWeight: !isYearly ? '700' : '400' }}>Monthly</span>
            <div onClick={() => setIsYearly(!isYearly)} style={{ 
              width: '50px', height: '26px', backgroundColor: 'var(--bg-card-high)', borderRadius: '20px', 
              padding: '3px', cursor: 'pointer', display: 'flex', alignItems: 'center'
            }}>
              <motion.div 
                animate={{ x: isYearly ? 24 : 0 }}
                style={{ width: '20px', height: '20px', backgroundColor: 'var(--primary)', borderRadius: '50%' }}
              />
            </div>
            <span style={{ color: isYearly ? 'white' : 'var(--text-muted)', fontWeight: isYearly ? '700' : '400' }}>Yearly <span style={{ color: 'var(--cta)', fontSize: '12px' }}>(Save 20%)</span></span>
          </div>
        </div>

        <div className="grid-3">
          {plans.map((p, i) => (
            <motion.div 
              key={p.name}
              className={`glass-card pricing-card ${p.popular ? 'popular' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ padding: '48px 32px', position: 'relative' }}
            >
              {p.popular && (
                <div style={{ position: 'absolute', top: '24px', right: '24px' }}>
                  <span className="badge">Most Popular</span>
                </div>
              )}
              <h3 style={{ fontSize: '20px', color: 'var(--text-muted)', marginBottom: '8px' }}>{p.name}</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '16px' }}>
                <span style={{ fontSize: '48px', fontWeight: '800' }}>{p.price}</span>
                {p.period && <span style={{ color: 'var(--text-muted)' }}>{p.period}</span>}
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '15px', marginBottom: '32px' }}>{p.desc}</p>
              
              <ul style={{ marginBottom: '40px' }}>
                {p.features.map(f => (
                  <li key={f} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px', fontSize: '15px' }}>
                    <div style={{ color: 'var(--primary)', flexShrink: 0 }}><Check size={18} /></div>
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`btn btn-lg ${p.popular ? 'btn-primary' : 'btn-ghost'}`} style={{ width: '100%' }}>
                {p.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .pricing-card.popular {
          border-color: var(--primary);
          box-shadow: 0 0 40px rgba(99,102,241,0.1);
        }
      `}} />
    </section>
  )
}
