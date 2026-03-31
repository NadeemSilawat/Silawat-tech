import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Products from './components/Products'
import TechStack from './components/TechStack'
import Pricing from './components/Pricing'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SplashScreen from './components/SplashScreen'
import { useState, useEffect } from 'react'

function App() {
  console.log('App component rendering');
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {showSplash && <SplashScreen />}
      <div style={{ opacity: showSplash ? 0 : 1, transition: 'opacity 0.6s ease', transitionDelay: '0.1s' }}>
        <Navbar />
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <Products />
          <TechStack />
          <Pricing />
          <WhyUs />
          <Testimonials />
          <CtaBanner />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
