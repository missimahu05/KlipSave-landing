import React from 'react';
import { 
  Download, Zap, Smartphone, PlayCircle, ShieldCheck, 
  Globe, Shield, HardDrive, Share2, Star, CheckCircle,
  Layers, LayoutGrid, ArrowRight, Instagram, Youtube,
  Music, Tv, Chrome
} from 'lucide-react';
import { motion } from 'framer-motion';
import './index.css';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

function App() {
  const APK_URL = "#"; 

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Elements */}
      <div className="glow-orb" style={{ width: '800px', height: '800px', background: 'var(--primary)', top: '-20%', left: '-10%' }}></div>
      <div className="glow-orb" style={{ width: '600px', height: '600px', background: 'var(--secondary)', bottom: '-10%', right: '-5%' }}></div>

      {/* Navbar */}
      <nav className="glass-nav">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="k-logo"
            style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '12px' }}>
              <Zap color="white" size={24} fill="white" />
            </div>
            <span style={{ fontSize: '1.4rem' }}>KlipSave</span>
          </motion.div>
          
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <div className="hidden md:flex" style={{ gap: '24px' }}>
              <a href="#features" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500 }}>Features</a>
              <a href="#how-it-works" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500 }}>Process</a>
            </div>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={APK_URL} 
              className="k-btn"
            >
              <Download size={18} /> <span>Get the App</span>
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="section-padding" style={{ paddingTop: '180px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', alignItems: 'center' }}>
            
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.div 
                variants={fadeIn}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--surface)', border: '1px solid var(--surface-border)', padding: '8px 16px', borderRadius: '100px', marginBottom: '32px' }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 12px var(--primary)' }}></span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>v1.0.0 Now Available</span>
              </motion.div>

              <motion.h1 
                variants={fadeIn}
                style={{ fontSize: 'clamp(3rem, 8vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '24px' }}
              >
                The Kinetic <br />
                <span className="text-gradient">Media Gateway</span>.
              </motion.h1>

              <motion.p 
                variants={fadeIn}
                className="text-muted"
                style={{ fontSize: '1.2rem', maxWidth: '540px', marginBottom: '40px' }}
              >
                KlipSave is a high-velocity engine designed to extract and organize your digital world. Seamless, lossless, and built for performance.
              </motion.p>

              <motion.div 
                variants={fadeIn}
                style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
              >
                <a href={APK_URL} className="k-btn" style={{ padding: '18px 36px' }}>
                  <Smartphone size={20} /> Download APK
                </a>
                <a href="#features" className="k-btn-outline" style={{ padding: '18px 36px' }}>
                  Explore Features <ArrowRight size={18} />
                </a>
              </motion.div>

              <motion.div 
                variants={fadeIn}
                style={{ marginTop: '56px', display: 'flex', gap: '48px' }}
              >
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>4K+</div>
                  <div className="text-muted" style={{ fontSize: '0.9rem' }}>Resolution</div>
                </div>
                <div style={{ width: '1px', height: '40px', background: 'var(--surface-border)' }}></div>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>80%</div>
                  <div className="text-muted" style={{ fontSize: '0.9rem' }}>Faster</div>
                </div>
                <div style={{ width: '1px', height: '40px', background: 'var(--surface-border)' }}></div>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>0</div>
                  <div className="text-muted" style={{ fontSize: '0.9rem' }}>Ads</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="animate-float"
              style={{ position: 'relative' }}
            >
              <div style={{ position: 'relative', zIndex: 2, padding: '12px', background: 'var(--surface-high)', borderRadius: '48px', border: '1px solid var(--surface-border)', boxShadow: '0 40px 100px -20px rgba(0,0,0,0.8)' }}>
                <img src="/mockup.png" alt="App Mockup" style={{ width: '100%', borderRadius: '36px', display: 'block' }} />
              </div>
              
              {/* Floating Status Cards */}
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="glass-card" 
                style={{ position: 'absolute', top: '15%', right: '-10%', padding: '16px', display: 'flex', gap: '12px', alignItems: 'center', zIndex: 3 }}
              >
                <div style={{ background: 'rgba(56, 189, 248, 0.1)', color: 'var(--secondary)', padding: '8px', borderRadius: '10px' }}>
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Verified</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>100% Secure</div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                className="glass-card" 
                style={{ position: 'absolute', bottom: '20%', left: '-15%', padding: '16px', display: 'flex', gap: '12px', alignItems: 'center', zIndex: 3 }}
              >
                <div style={{ background: 'rgba(255, 90, 31, 0.1)', color: 'var(--primary)', padding: '8px', borderRadius: '10px' }}>
                  <Zap size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Speed</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Turbo Engine</div>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </header>

      {/* Social Proof / Supported Platforms */}
      <section style={{ borderY: '1px solid var(--surface-border)', background: 'rgba(255,255,255,0.01)', padding: '40px 0' }}>
        <div className="container">
          <p className="text-muted" style={{ textAlign: 'center', marginBottom: '32px', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Supported by the Universe</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '64px', flexWrap: 'wrap', opacity: 0.5 }}>
            <Youtube size={32} />
            <Instagram size={32} />
            <Music size={32} />
            <Tv size={32} />
            <Chrome size={32} />
            <Globe size={32} />
          </div>
        </div>
      </section>

      {/* Bento Features Section */}
      <section id="features" className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px' }}>Engineered for <span className="text-gradient">Perfection</span>.</h2>
            <p className="text-muted" style={{ fontSize: '1.1rem' }}>No compromises. Just pure performance and high-quality media.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bento-grid"
          >
            <motion.div whileHover={{ scale: 1.01 }} className="bento-item bento-8 glass-card" style={{ padding: '40px' }}>
              <div style={{ background: 'var(--primary)', width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Zap color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>High Velocity Downloads</h3>
              <p className="text-muted">Extract content at breakneck speeds. Our multi-threaded engine ensures you get your files in seconds, not minutes.</p>
              <div style={{ marginTop: '32px', display: 'flex', gap: '8px' }}>
                <span style={{ padding: '4px 12px', background: 'var(--surface-high)', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>4K Support</span>
                <span style={{ padding: '4px 12px', background: 'var(--surface-high)', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>8K Support</span>
                <span style={{ padding: '4px 12px', background: 'var(--surface-high)', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>HDR</span>
              </div>
            </motion.div>

            <motion.div whileHover={{ scale: 1.01 }} className="bento-item bento-4 glass-card" style={{ padding: '40px' }}>
              <div style={{ background: 'var(--secondary)', width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Music color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Audio Lossless</h3>
              <p className="text-muted">Extract high-fidelity audio directly from any source. Perfect for audiophiles.</p>
            </motion.div>

            <motion.div whileHover={{ scale: 1.01 }} className="bento-item bento-4 glass-card" style={{ padding: '40px' }}>
              <div style={{ background: '#10B981', width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Shield color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Privacy First</h3>
              <p className="text-muted">No tracking. No logs. Your downloads are your business. Completely offline capable.</p>
            </motion.div>

            <motion.div whileHover={{ scale: 1.01 }} className="bento-item bento-8 glass-card" style={{ padding: '40px', display: 'flex', alignItems: 'center', gap: '40px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ background: '#F59E0B', width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <LayoutGrid color="white" />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Universal Compatibility</h3>
                <p className="text-muted">One app to rule them all. Download from YouTube, Instagram, X, TikTok, and 100+ other platforms.</p>
              </div>
              <div className="hidden md:block" style={{ flex: 1, opacity: 0.3 }}>
                <Globe size={120} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="section-padding" style={{ background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '3rem', fontWeight: 800 }}>Simple as <span className="text-gradient">One, Two, Three</span>.</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
            {[
              { icon: <Share2 />, title: "Copy Link", desc: "Just copy the URL of the media you want to save." },
              { icon: <Layers />, title: "Paste & Process", desc: "KlipSave automatically detects and analyzes the source." },
              { icon: <CheckCircle />, title: "Ready to Go", desc: "Choose your quality and save it to your device instantly." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass-card" 
                style={{ padding: '40px', textAlign: 'center' }}
              >
                <div style={{ background: 'var(--surface-high)', width: '64px', height: '64px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: 'var(--primary)' }}>
                  {step.icon}
                </div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{step.title}</h4>
                <p className="text-muted">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding">
        <div className="container">
          <div className="glass-card" style={{ padding: '80px 40px', textAlign: 'center', background: 'linear-gradient(145deg, var(--surface), rgba(255, 90, 31, 0.05))' }}>
            <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '24px' }}>Ready to Elevate Your <br /> <span className="text-gradient">Media Experience?</span></h2>
            <p className="text-muted" style={{ fontSize: '1.2rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>Join thousands of users who have already switched to the most powerful media utility on Android.</p>
            <a href={APK_URL} className="k-btn" style={{ padding: '20px 48px', fontSize: '1.1rem' }}>
              Download KlipSave Now
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '60px 0', borderTop: '1px solid var(--surface-border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '40px' }}>
            <div className="k-logo">
              <Zap color="var(--primary)" size={24} fill="var(--primary)" />
              <span>KlipSave</span>
            </div>
            
            <div style={{ display: 'flex', gap: '32px' }}>
              <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Privacy Policy</a>
              <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Terms of Service</a>
              <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Contact</a>
            </div>

            <div className="text-muted" style={{ fontSize: '0.9rem' }}>
              © 2024 KlipSave. Built for the kinetic web.
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;


