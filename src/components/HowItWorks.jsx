import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Post Requirements',
      description: 'Upload your assignment instructions or project goals, specify a budget, and set your deadline.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 20h9"/>
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
        </svg>
      )
    },
    {
      number: '02',
      title: 'Choose a Peer',
      description: 'Qualified student solvers bid on your gig. Review their pitch, previous ratings, and select the best fit.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      )
    },
    {
      number: '03',
      title: 'Secure Escrow',
      description: 'Fund the project. The payment is held safely in our Escrow container. Work begins with complete peace of mind.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      )
    },
    {
      number: '04',
      title: 'Verify & Release',
      description: 'Review the completed work. Once satisfied, release the funds to your solver. Zero stress, full marks.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      )
    }
  ];

  return (
    <section id="how-it-works" className="section bg-secondary-wrapper">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>Simple, Secure Flow</span>
          <h2>How EduGig Works</h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto 0' }}>
            We protect both posters and solvers. Here is the step-by-step transaction model that makes student collaboration effortless.
          </p>
        </div>

        <div className="steps-container">
          {steps.map((step, idx) => (
            <div key={idx} className="glass-panel step-card hover-lift">
              <div className="step-num">{step.number}</div>
              
              <div style={{
                background: 'rgba(168, 85, 247, 0.1)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                color: 'var(--secondary)',
                width: '56px',
                height: '56px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0.5rem 0'
              }}>
                {step.icon}
              </div>

              <h3>{step.title}</h3>
              <p style={{ fontSize: '0.9rem' }}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
