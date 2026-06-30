import React, { useState } from 'react';

export default function Footer({ onPostGigClick }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate subscribe
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1 */}
          <div className="footer-col">
            <a href="#home" className="logo" style={{ marginBottom: '0.5rem' }}>
              <span className="logo-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
                </svg>
              </span>
              EduGig
            </a>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              The premium peer-to-peer marketplace where students post assignments and project requirements, and skilled peers get them done securely for money.
            </p>
          </div>

          {/* Col 2 */}
          <div className="footer-col">
            <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>For Posters</h4>
            <ul className="footer-links">
              <li><a href="#flow" onClick={(e) => { e.preventDefault(); onPostGigClick(); }}>Post an Assignment</a></li>
              <li><a href="#flow">Project Requirement Gigs</a></li>
              <li><a href="#security">Escrow Payment Vault</a></li>
              <li><a href="#how-it-works">How to Hire Peers</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="footer-col">
            <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>For Solvers</h4>
            <ul className="footer-links">
              <li><a href="#gigs">Browse Open Gigs</a></li>
              <li><a href="#security">Student Verification (.edu)</a></li>
              <li><a href="#how-it-works">Milestone Delivery</a></li>
              <li><a href="#testimonials">Earnings Stories</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="footer-col">
            <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Stay Connected</h4>
            <p style={{ fontSize: '0.9rem' }}>Join the newsletter to receive alert digests of high-paying assignments and projects.</p>
            {subscribed ? (
              <div style={{ color: 'var(--accent)', fontSize: '0.85rem', padding: '0.5rem 0' }}>
                ✓ Subscribed successfully!
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input 
                  type="email" 
                  required
                  placeholder="Enter .edu email" 
                  className="form-control"
                  style={{ marginBottom: 0, padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm" style={{ padding: '0.5rem 1rem' }}>
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} EduGig. Created for students, by students.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
            <a href="#rules" onClick={(e) => e.preventDefault()}>Honor Code</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
