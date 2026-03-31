import { motion } from 'framer-motion'

export default function SplashScreen() {
  return (
    <div style={{ 
      position: 'fixed', inset: 0, zIndex: 9999, background: '#0A0A0F', 
      display: 'flex', alignItems: 'center', justifyContent: 'center' 
    }}>
      <div style={{ textAlign: 'center' }}>
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ 
            width: '80px', height: '80px', borderRadius: '18px', 
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            margin: '0 auto 24px', boxShadow: '0 0 40px rgba(99,102,241,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          <svg width="40" height="40" viewBox="0 0 28 28" fill="white">
            <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" fill="none" stroke="white" strokeWidth="2" />
            <circle cx="14" cy="14" r="4" fill="white" />
          </svg>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 0.6 }}
        >
          <h1 style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-0.03em' }}>
            Silawat<span style={{ color: 'var(--primary)' }}>Tech</span>
          </h1>
          <div style={{ width: '100px', height: '2px', background: 'rgba(255,255,255,0.1)', margin: '12px auto', borderRadius: '1px', position: 'relative', overflow: 'hidden' }}>
            <motion.div 
               animate={{ x: [-100, 100] }}
               transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
               style={{ position: 'absolute', inset: 0, background: 'var(--primary)' }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
