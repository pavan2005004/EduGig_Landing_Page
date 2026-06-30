import React from 'react';

export default function Security() {
  const features = [
    {
      title: 'Milestone Escrow Protection',
      description: 'Your money remains secure in our transit vault. Payment is only released to your peer solver once you have reviewed the work and clicked approve.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      )
    },
    {
      title: 'Verified Student Network',
      description: 'We restrict account sign-ups to current college students. Every account is validated via institutional (.edu) email verification before bidding or posting.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      )
    },
    {
      title: 'Pseudonymous & Encrypted',
      description: 'Protect your academic record and identity. Communicate using student handles while your true university profile and details remain strictly private.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      )
    }
  ];

  return (
    <section id="security" className="section">
      {/* Subtle glow orb */}
      <div className="glass-background-effect">
        <div className="glow-orb glow-orb-secondary" style={{ top: '25%', left: '50%', transform: 'translateX(-50%)' }}></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>Trust & Safety First</span>
          <h2>Safe, Private & Peer-Approved</h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto 0' }}>
            We design every layer of EduGig with security in mind, so you can collaborate with your academic peers without worrying about fraud or exposure.
          </p>
        </div>

        <div className="security-grid">
          {features.map((item, index) => (
            <div key={index} className="glass-panel security-card hover-lift">
              <div style={{
                color: 'var(--accent)',
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
