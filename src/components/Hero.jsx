import React from 'react';

export default function Hero({ onPostGigClick }) {
  return (
    <header id="home" className="section hero">
      {/* Background glow effects */}
      <div className="glass-background-effect">
        <div className="glow-orb glow-orb-primary" style={{ top: '-10%', left: '-5%' }}></div>
        <div className="glow-orb glow-orb-secondary" style={{ bottom: '15%', right: '-10%' }}></div>
      </div>

      <div className="container hero-grid">
        <div className="hero-content animate-fade-in">
          <span className="hero-subtitle">Student Peer-to-Peer Hub</span>
          <h1>
            Your Homework. <br />
            Your Projects. <br />
            <span className="text-gradient">Done by Peers.</span>
          </h1>
          <p>
            EduGig connects students who need academic or project help with skilled classmates ready to assist. Secure escrow payments, peer-verified quality, and instant payouts.
          </p>

          <div className="hero-buttons">
            <button onClick={onPostGigClick} className="btn btn-primary">
              Post an Assignment
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" x2="12" y1="5" y2="19"/>
                <line x1="5" x2="19" y1="12" y2="12"/>
              </svg>
            </button>
            <a href="#gigs" className="btn btn-secondary">
              Browse Open Gigs
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" x2="19" y1="12" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">12K+</span>
              <span className="stat-label">Active Solvers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">$340K+</span>
              <span className="stat-label">Total Student Earnings</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">98.4%</span>
              <span className="stat-label">Satisfaction Rate</span>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="hero-mockup-wrapper">
            <div className="hero-mockup">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-muted)', paddingBottom: '0.75rem' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }}></div>
                </div>
                <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>LIVE SIMULATOR</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="glass-panel" style={{ padding: '1rem', border: '1px solid rgba(59, 130, 246, 0.25)', background: 'rgba(59, 130, 246, 0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span className="badge badge-primary">CS / React</span>
                    <span style={{ color: 'var(--accent)', fontWeight: '700' }}>$150</span>
                  </div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>Build Interactive Dashboard</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Need a dashboard layout in React with custom CSS graphs and state management. Due in 3 days.</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>By: Alex M. (MIT)</span>
                    <span style={{ color: 'var(--accent-orange)' }}>⚡ Available to Take</span>
                  </div>
                </div>

                <div className="glass-panel" style={{ padding: '1rem', border: '1px solid rgba(168, 85, 247, 0.25)', background: 'rgba(168, 85, 247, 0.05)', opacity: '0.85' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span className="badge badge-secondary">Calculus III</span>
                    <span style={{ color: 'var(--accent)', fontWeight: '700' }}>$45</span>
                  </div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>Multivariable Calc Assignment 4</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Need step-by-step solutions for 5 vector calculus questions. Formulas must be written in LaTeX.</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>By: Sarah K. (Stanford)</span>
                    <span style={{ color: 'var(--accent)' }}>✓ Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
