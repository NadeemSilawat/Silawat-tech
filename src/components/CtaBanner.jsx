import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CtaBanner() {
  return (
    <section className="section" style={{ padding: '60px 0' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ 
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 50%, var(--cta) 100%)',
            padding: '80px 40px',
            borderRadius: 'var(--radius-xl)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Background pattern */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 className="section-title" style={{ color: 'white', marginBottom: '16px' }}>
              Ready to Transform Your Business?
            </h2>
            <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto 40px' }}>
              Join hundreds of Indian businesses already scaling their dreams with Silawat Tech.
            </p>
            <button className="btn btn-white btn-lg">
              Get Started Free <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
