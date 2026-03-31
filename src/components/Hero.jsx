import { motion } from 'framer-motion'
import { ArrowRight, Play, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="section hero" style={{ paddingTop: '160px', paddingBottom: '120px' }}>
      {/* Background Gradients */}
      <div className="gradient-mesh mesh-purple" style={{ width: '600px', height: '600px', top: '-100px', left: '-100px' }}></div>
      <div className="gradient-mesh mesh-violet" style={{ width: '500px', height: '500px', top: '200px', right: '-100px' }}></div>
      
      <div className="container">
        <div className="hero-content" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '24px' }}
          >
            <span className="badge">
              <span style={{ fontSize: '16px' }}>🚀</span> Trusted by startups | Secure & Scalable | Affordable Pricing
            </span>
          </motion.div>

          <motion.h1 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', maxWidth: '900px', margin: '0 auto 24px' }}
          >
            Empowering Businesses With <span style={{ color: 'transparent', background: 'linear-gradient(135deg, #6366F1, #8B5CF6, #3B82F6)', backgroundClip: 'text', WebkitBackgroundClip: 'text' }}>Scalable SaaS Solutions</span>
          </motion.h1>

          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ margin: '0 auto 40px', fontSize: '19px' }}
          >
            Cloud-based web applications that automate workflows, manage customers, 
            and grow with your business — at startup-friendly pricing.
          </motion.p>

          <motion.div 
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '80px' }}
          >
            <button className="btn btn-primary btn-lg">
              Start Free Trial <ArrowRight size={18} />
            </button>
            <button className="btn btn-ghost btn-lg">
              <Play size={18} style={{ fill: 'currentColor' }} /> See How It Works
            </button>
          </motion.div>

          {/* Hero Visual: Dashboard Mockup */}
          <motion.div 
            className="hero-visual"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            style={{ position: 'relative', width: '100%', maxWidth: '1000px', margin: '0 auto' }}
          >
            <div className="glass-card mockup-main" style={{ padding: '8px', background: 'rgba(26, 26, 34, 0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bbbda5366a7b?q=80&w=1470&auto=format&fit=crop" 
                alt="SaaS Dashboard" 
                style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
              />
            </div>
            
            {/* Floating UI Elements */}
            <motion.div 
              className="glass-card floating-card"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: 'absolute', top: '10%', left: '-5%', padding: '20px', width: '220px', zIndex: 2 }}
            >
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={20} color="#6366F1" />
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>Automation</div>
                  <div style={{ fontSize: '14px', fontWeight: '700' }}>Active Now</div>
                </div>
              </div>
              <div style={{ height: '4px', width: '100%', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', position: 'relative' }}>
                <div style={{ height: '4px', width: '70%', background: 'var(--primary)', borderRadius: '2px' }}></div>
              </div>
            </motion.div>

            <motion.div 
              className="glass-card floating-card"
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              style={{ position: 'absolute', bottom: '15%', right: '-8%', padding: '20px', width: '240px', zIndex: 2 }}
            >
              <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '8px' }}>Global Reach</div>
              <div style={{ height: '100px', display: 'flex', alignItems: 'flex-end', gap: '6px' }}>
                {[40, 70, 45, 90, 60, 80].map((h, i) => (
                  <div key={i} style={{ flex: 1, height: `${h}%`, background: 'var(--cta)', borderRadius: '4px 4px 0 0', opacity: 0.3 + (i * 0.1) }}></div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
