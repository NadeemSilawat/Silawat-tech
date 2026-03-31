import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, MapPin } from 'lucide-react'

// Custom SVGs for missing Linkedin and Github icons in lucide-react
const Linkedin = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
)

const Github = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
)

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message sent! We will get back to you soon.')
    setForm({ name: '', email: '', company: '', message: '' })
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="grid-2" style={{ gap: '60px' }}>
          <div>
            <span className="section-label">Contact Us</span>
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-subtitle" style={{ marginBottom: '48px' }}>
              Have questions about our plans or need a custom solution? Fill out the form and our team will get back to you within 24 hours.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div className="icon-circle" style={{ color: '#fff' }}><Mail size={22} /></div>
                <div>
                  <div style={{ fontSize: '13px', opacity: 0.5 }}>Email Address</div>
                  <div style={{ fontWeight: '700' }}>hello@silawat.tech</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div className="icon-circle" style={{ color: '#fff' }}><MapPin size={22} /></div>
                <div>
                  <div style={{ fontSize: '13px', opacity: 0.5 }}>Our Headquarters</div>
                  <div style={{ fontWeight: '700' }}>Silicon Tower, Jaipur, Rajasthan, India</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                <a href="#" className="icon-circle" style={{ width: '42px', height: '42px' }} aria-label="Linkedin"><Linkedin size={18} /></a>
                <a href="#" className="icon-circle" style={{ width: '42px', height: '42px' }} aria-label="Github"><Github size={18} /></a>
              </div>
            </div>
          </div>

          <motion.div 
            className="glass-card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ padding: '40px' }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="input-group">
                  <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', opacity: 0.7 }}>Full Name</label>
                  <input 
                    className="contact-input" required
                    value={form.name} onChange={e => setForm({...form, name: e.target.value})} 
                  />
                </div>
                <div className="input-group">
                  <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', opacity: 0.7 }}>Email Address</label>
                  <input 
                    className="contact-input" type="email" required
                    value={form.email} onChange={e => setForm({...form, email: e.target.value})} 
                  />
                </div>
              </div>
              <div className="input-group">
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', opacity: 0.7 }}>Company</label>
                <input 
                  className="contact-input" 
                  value={form.company} onChange={e => setForm({...form, company: e.target.value})} 
                />
              </div>
              <div className="input-group">
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', opacity: 0.7 }}>Message</label>
                <textarea 
                  className="contact-input" rows="5" required
                  value={form.message} onChange={e => setForm({...form, message: e.target.value})} 
                />
              </div>
              <button className="btn btn-primary btn-lg" type="submit">
                <Send size={18} /> Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .contact-input {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--glass-border);
          padding: 14px 18px;
          border-radius: 10px;
          color: white;
          font-family: inherit;
          font-size: 15px;
          outline: none;
          transition: var(--transition);
        }
        .contact-input:focus {
          border-color: var(--primary);
          background: rgba(255,255,255,0.08);
        }
      `}} />
    </section>
  )
}
