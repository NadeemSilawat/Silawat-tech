import { motion } from 'framer-motion'
import { Briefcase, HeartHandshake, ShieldCheck, Gem } from 'lucide-react'

const products = [
  {
    icon: <Briefcase size={28} />,
    name: 'Business Operations Suite',
    desc: 'Everything you need to run your business operations smoothly and efficiently.',
    color: '#6366F1'
  },
  {
    icon: <HeartHandshake size={28} />,
    name: 'Customer Relationship Manager',
    desc: 'Build lasting relationships with our intuitive and powerful CRM system.',
    color: '#8B5CF6'
  },
  {
    icon: <ShieldCheck size={28} />,
    name: 'Payment & Billing System',
    desc: 'Secure and automated billing solutions for modern Indian enterprises.',
    color: '#3B82F6'
  },
  {
    icon: <Gem size={28} />,
    name: 'Custom Enterprise solutions',
    desc: 'Bespoke software solutions tailored precisely to your specific business needs.',
    color: '#F59E0B'
  }
]

export default function Products() {
  return (
    <section id="products" className="section">
      {/* Background Gradients */}
      <div className="gradient-mesh mesh-blue" style={{ width: '600px', height: '600px', bottom: '-200px', left: '-100px' }}></div>
      
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="section-title">Our SaaS Products</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Explore our suite of purpose-built applications designed to tackle specific business challenges.
          </p>
        </div>

        <div className="grid-2">
          {products.map((p, i) => (
            <motion.div 
              key={p.name}
              className="glass-card product-card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ padding: '32px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}
            >
              <div style={{ 
                width: '64px', height: '64px', borderRadius: '16px', backgroundColor: `${p.color}20`, 
                color: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                {p.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '12px' }}>{p.name}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>{p.desc}</p>
                <a href="#contact" className="learn-more-link" style={{ color: p.color, fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Learn More <span style={{ transition: '0.2s', display: 'inline-block' }}>→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .product-card:hover .learn-more-link span {
          transform: translateX(4px);
        }
      `}} />
    </section>
  )
}
