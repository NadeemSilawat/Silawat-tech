export default function Footer() {
  return (
    <footer style={{ padding: '80px 0 40px', borderTop: '1px solid var(--glass-border)', backgroundColor: '#07070a' }}>
      <div className="container">
        <div className="grid-4" style={{ marginBottom: '60px' }}>
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '22px', fontWeight: '800', marginBottom: '20px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}></div>
              Silawat<span>Tech</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
              Simplifying Business. Scaling Dreams. The premium SaaS platform built for the Indian digital evolution.
            </p>
          </div>
          
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '24px' }}>Services</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '15px' }}>
              <li><a href="#features">Automation</a></li>
              <li><a href="#features">CRM Suite</a></li>
              <li><a href="#features">Billing Ops</a></li>
              <li><a href="#features">Custom Apps</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '24px' }}>Company</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '15px' }}>
              <li><a href="#why-us">About Us</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '24px' }}>Connect</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '15px' }}>
              <li><a href="#">LinkedIn</a></li>
              <li><a href="#">Twitter / X</a></li>
              <li><a href="#">GitHub</a></li>
              <li><a href="#">Instagram</a></li>
            </ul>
          </div>
        </div>
        
        <div className="divider"></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px', color: 'var(--text-faint)', fontSize: '14px' }}>
          <p>© 2025 Silawat Tech. All rights reserved.</p>
          <p>Handcrafted in Jaipur, Rajasthan 🇮🇳</p>
        </div>
      </div>
    </footer>
  )
}
