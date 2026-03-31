import { motion } from 'framer-motion'

const reviews = [
  {
    name: "Ravi Sharma",
    role: "CEO",
    company: "AgriTech Startup, Jaipur",
    stars: 5,
    text: "Silawat Tech transformed our billing process completely. The localized support in Rajasthan is unparalleled compared to global giants."
  },
  {
    name: "Priya Meena",
    role: "Founder",
    company: "EduSpark, Udaipur",
    stars: 5,
    text: "The CRM is incredibly intuitive. Our lead follow-up rate improved 3x within the first month. Highly recommend their suite!"
  },
  {
    name: "Arjun Singh",
    role: "Operations Head",
    company: "RetailPro, Jodhpur",
    stars: 5,
    text: "Affordable, scalable, and built for businesses like ours. Fin-Sync module is a lifesaver for GST reconciliation."
  }
]

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Our Customers Say</h2>
        </div>

        <div className="grid-3">
          {reviews.map((r, i) => (
            <motion.div 
              key={r.name}
              className="glass-card testimonial-card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ padding: '32px' }}
            >
              <div className="stars">{'★'.repeat(r.stars)}</div>
              <p style={{ fontSize: '17px', fontStyle: 'italic', marginBottom: '24px', color: 'var(--text-primary)' }}>
                "{r.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800' }}>
                  {r.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: '700' }}>{r.name}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{r.role}, {r.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
