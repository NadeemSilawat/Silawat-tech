import { motion } from 'framer-motion'

const techList = [
  'React.js', 'Node.js', 'MongoDB', 'Express', 'Cloud APIs', 'Stripe', 
  'Razorpay', 'REST APIs', 'JWT Auth', 'Docker', 'AWS', 'Tailwind',
  'Framer Motion', 'PostgreSQL', 'TypeScript', 'NextUI'
]

export default function TechStack() {
  return (
    <section className="section" style={{ padding: '80px 0', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '600', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '4px' }}>
          Built With Modern Technology
        </h2>
      </div>

      <div className="marquee-container" style={{ width: '100%', overflow: 'hidden', whiteSpace: 'nowrap', position: 'relative' }}>
        <motion.div 
          className="marquee-content"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ display: 'flex', gap: '60px', width: 'fit-content' }}
        >
          {/* Double list for seamless loop */}
          {[...techList, ...techList].map((tech, i) => (
            <div key={i} className="tech-item" style={{ fontSize: '32px', fontWeight: '800', color: 'var(--text-faint)', transition: 'var(--transition)' }}>
              {tech}
            </div>
          ))}
        </motion.div>
        
        {/* Gradients to fade edges */}
        <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '100px', background: 'linear-gradient(90deg, var(--bg-base), transparent)', zIndex: 1 }}></div>
        <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '100px', background: 'linear-gradient(-90deg, var(--bg-base), transparent)', zIndex: 1 }}></div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .tech-item:hover {
          color: var(--primary-light);
          transform: scale(1.1);
        }
      `}} />
    </section>
  )
}
