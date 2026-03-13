import React, { useState } from 'react';
import './App.css';

// Using local asset paths (placeholders for now, will link generated images)
const HERO_IMG = '/assets/hero.png';
const CFD_IMG = '/assets/cfd.png';
const LIGHT_IMG = '/assets/light.png';
const THERMAL_IMG = '/assets/thermal.png';
const VIBE_IMG = '/assets/vibe.png';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="app">
      <div className="shade-left"></div>
      <div className="shade-center"></div>
      <div className="shade-right"></div>
      <nav className="navbar glass">
        <div className="container nav-content">
          <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L2 8L12 13L22 8L12 3Z" stroke="var(--primary-accent)" strokeWidth="2" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="var(--primary-accent)" strokeWidth="2" strokeLinejoin="round" />
              <path d="M2 16L12 21L22 16" stroke="var(--primary-accent)" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            THE CORRECT STEPS
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="28" height="20" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="24" height="2" fill="currentColor" />
              <rect y="7" width="24" height="2" fill="currentColor" />
              <rect y="14" width="24" height="2" fill="currentColor" />
            </svg>
          </button>

          <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><a href="#home" className="active" onClick={() => setIsMobileMenuOpen(false)}>HOME</a></li>
            <li><a href="#solutions" onClick={() => setIsMobileMenuOpen(false)}>SOLUTIONS</a></li>
            <li><a href="#tech-stack" onClick={() => setIsMobileMenuOpen(false)}>TECH STACK</a></li>
            <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>CONTACT</a></li>
            <li><a href="#consult" className="btn-secondary nav-btn" onClick={() => setIsMobileMenuOpen(false)}>CONSULT AN EXPERT</a></li>
          </ul>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-overlay"></div>
        <img src={HERO_IMG} alt="Aerospace Engineering" className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-text">
            <h2>Problem Solving Robotics & Automation</h2>
            <h1>Engineering Answers for Industrial & Defense Issues</h1>
            <p className="subtitle">We provide mission-critical robotics and automation solutions through advanced CAD, Crash & Impact dynamics, and biomechanical principles.</p>
            <div className="hero-btns">
              <button className="btn-primary">Start Project</button>
              <button className="btn-secondary">Our Methodology</button>
            </div>
          </div>
        </div>
      </header>

      <section className="services-grid-wrapper container">
        <div className="services-header">
          <h2>Core Automation & Robotic Solutions</h2>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <img src={CFD_IMG} alt="Robotics" />
            <p>PROBLEM-SOLVING ROBOTICS</p>
          </div>
          <div className="service-card">
            <img src={LIGHT_IMG} alt="Automation" />
            <p>AUTOMATION SOLUTIONS</p>
          </div>
          <div className="service-card">
            <img src={THERMAL_IMG} alt="FEM" />
            <p>FEM & STRUCTURAL ANALYSIS</p>
          </div>
          <div className="service-card">
            <img src={VIBE_IMG} alt="Crash" />
            <p>CRASH & IMPACT SIMULATION</p>
          </div>
        </div>
      </section>

      <section className="bottom-sections container">
        <div className="specializations">
          <h3><span className="accent">▶</span> SPECIALIZATIONS</h3>
          <div className="spec-grid">
            <div className="spec-item"><div className="icon">⬡</div><p>Structural Integrity</p></div>
            <div className="spec-item"><div className="icon">⚙</div><p>Sensing Systems</p></div>
            <div className="spec-item"><div className="icon">🌐</div><p>Thermal Analysis</p></div>
          </div>
        </div>

        <div className="recent-apps">
          <h3><span className="accent">▶</span> RECENT APPLICATIONS</h3>
          <div className="app-grid">
            <div className="app-card glass"><img src={THERMAL_IMG} /></div>
            <div className="app-card glass"><img src={CFD_IMG} /></div>
            <div className="app-card glass"><img src={VIBE_IMG} /></div>
          </div>
          <button className="btn-primary learn-more">LEARN MORE</button>
        </div>
      </section>

      <section className="stack-impact-section container">
        <div className="tech-stack">
          <h3><span className="accent">▶</span> TECH STACK</h3>
          <div className="stack-timeline">
            <div className="stack-item">
              <div className="stack-icon-circle"><span className="icon">∨</span></div>
              <p>BIOMECHANICS</p>
            </div>
            <div className="stack-item">
              <div className="stack-icon-circle"><span className="icon">⚙</span></div>
              <p>FLEXURE JOINTS</p>
            </div>
            <div className="stack-item">
              <div className="stack-icon-circle"><span className="icon">⬡</span></div>
              <p>ADVANCED CAD</p>
            </div>
            <div className="stack-item">
              <div className="stack-icon-circle"><span className="icon">🤖</span></div>
              <p>MICRO ROBOTICS</p>
            </div>
          </div>
        </div>

        <div className="engineering-impact">
          <h3><span className="accent">▶</span> ENGINEERING FOR IMPACT</h3>
          <div className="impact-cards">
            <div className="impact-card glass">
              <div className="img-placeholder"><img src={THERMAL_IMG} alt="Defense Infrastructure" /></div>
              <div className="impact-content">
                <h4>DEFENSE INFRASTRUCTURE</h4>
                <p>Validating structural integrity against crash scenarios.</p>
                <button className="btn-primary learn-more-btn">LEARN MORE</button>
              </div>
            </div>
            <div className="impact-card glass">
              <div className="img-placeholder"><img src={CFD_IMG} alt="Industrial Automation" /></div>
              <div className="impact-content">
                <h4>INDUSTRIAL AUTOMATION</h4>
                <p>Custom end effectors to solve throughput issues.</p>
                <button className="btn-primary learn-more-btn">LEARN MORE</button>
              </div>
            </div>
            <div className="impact-card glass">
              <div className="img-placeholder"><img src={VIBE_IMG} alt="Mechanical Specs" /></div>
              <div className="impact-content">
                <h4>MECHANICAL SPECS</h4>
                <p>Flexure joints for next-generation robotic...</p>
                <button className="btn-primary learn-more-btn">LEARN MORE</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="technical-issues-section container border-top border-bottom">
        <div className="tech-issues-content">
          <h2>SOLVE YOUR TECHNICAL ISSUES</h2>
          <p className="subtitle">Our approach combines fundamental physics with advanced robotics to provide the correct steps for industrial automation.</p>
          <div className="tech-issues-btns">
            <button className="btn-outline-primary" onClick={() => window.location.href = 'mailto:contact@thecorrectsteps.com'}>EMAIL CONTACT</button>
            <button className="btn-solid-muted">CASE STUDIES</button>
          </div>
        </div>
        <div className="process-overview glass">
          <div className="process-icon">▤</div>
          <p>PROCESS OVERVIEW</p>
        </div>
      </section>

      <footer className="main-footer container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3><span className="accent">📚</span> THE CORRECT STEPS</h3>
            <p>SPECIALIZED IN PROBLEM-SOLVING ROBOTICS AND AUTOMATION FOR INDUSTRIAL AND DEFENSE SECTORS.</p>
          </div>
          <div className="footer-links">
            <h4>SOLUTIONS</h4>
            <ul>
              <li><a href="#">CUSTOM ROBOTICS</a></li>
              <li><a href="#">INDUSTRIAL AUTOMATION</a></li>
              <li><a href="#">CRASH & IMPACT SIMULATION</a></li>
              <li><a href="#">FEM & CAD MODELLING</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>TECHNOLOGIES</h4>
            <ul>
              <li><a href="#">BIOMECHANICS</a></li>
              <li><a href="#">FLEXURE JOINTS</a></li>
              <li><a href="#">ORIGAMI MICRO-ROBOTICS</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>LEGAL</h4>
            <ul>
              <li><a href="#">PRIVACY POLICY</a></li>
              <li><a href="#">TERMS OF SERVICE</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom border-top">
          <p>© 2026 THE CORRECT STEPS. ALL RIGHTS RESERVED.</p>
          <p><a href="#">THECORRECTSTEPS.COM ↗</a></p>
        </div>
      </footer>
    </div>
  );
}

export default App;
