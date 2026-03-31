import { motion } from 'framer-motion'
import { Target, Settings, Rocket } from 'lucide-react'

const steps = [
  {
    icon: <Target size={32} color="#6366F1" />,
    step: '01',
    title: 'Choose Your Plan',
    desc: 'Select from our startup, growth, or enterprise plans based on your current scale.'
  },
  {
    icon: <Settings size={32} color="#8B5CF6" />,
    step: '02',
    title: 'Set Up Your Workspace',
    desc: 'Onboard your team in minutes with our guided setup and easy integrations.'
  },
  {
    icon: <Rocket size={32} color="#3B82F6" />,
    step: '03',
    title: 'Automate & Scale',
    desc: 'Let our platform handle the manual work while you focus on growing your business.'
  }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section" style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 className="section-title">Get Started in 3 Simple Steps</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            We've streamlined the onboarding process to get your business up and running in record time.
          </p>
        </div>

        <div className="steps-container" style={{ position: 'relative' }}>
          {/* Connector Line (Desktop Only) */}
          <div className="steps-line"></div>

          <div className="grid-3">
            {steps.map((item, i) => (
              <motion.div 
                key={item.title}
                className="step-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}
              >
                <div className="step-badge">{item.step}</div>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--bg-surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: '0 0 20px rgba(99,102,241,0.1)' }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .steps-line {
          position: absolute;
          top: 80px;
          left: 15%;
          right: 15%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          z-index: 0;
        }
        .step-badge {
          font-size: 14px;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 8px;
          font-family: monospace;
          opacity: 0.5;
        }
        @media (max-width: 768px) {
          .steps-line { display: none; }
        }
      `}} />
    </section>
  )
}
