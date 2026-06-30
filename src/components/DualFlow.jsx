import React from 'react';

export default function DualFlow({ onPostGigClick }) {
  return (
    <section id="flow" className="section bg-secondary-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>Two Ways to Leverage EduGig</span>
          <h2>Our Services</h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto 0' }}>
            Whether you need a quick assignment completed in a few hours or a complex engineering project built from scratch, EduGig has a dedicated flow for it.
          </p>
        </div>

        <div className="dual-flow-grid">
          {/* Assignment Gigs Card */}
          <div className="glass-panel flow-card poster hover-lift">
            <div className="flow-icon">
              {/* SVG Clipboard/Task list */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                <path d="m9 14 2 2 4-4"/>
              </svg>
            </div>
            
            <h3>Homework & Assignment Gigs</h3>
            <p>
              Got stuck on complex calculus sheets, code bugs, or essay write-ups? Post your task, set a deadline, and choose the best offer from qualified peers.
            </p>
            
            <ul className="flow-features">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Fast turnaround (even under 12 hours)</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Peer review & plagiarism reports included</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Pay only when you approve the solutions</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Direct chat with your chosen solver</span>
              </li>
            </ul>

            <button onClick={onPostGigClick} className="btn btn-primary" style={{ marginTop: 'auto' }}>
              Post Assignment
            </button>
          </div>

          {/* Project Gigs Card */}
          <div className="glass-panel flow-card solver hover-lift">
            <div className="flow-icon">
              {/* SVG Code/Terminal */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>

            <h3>Term & Project Gigs</h3>
            <p>
              Collaborate on larger requirements like full-stack web applications, engineering prototypes, comprehensive research papers, or UI/UX designs.
            </p>

            <ul className="flow-features">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Milestone-based delivery & payouts</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Technical stack matching & verification</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Support for git repositories & deployments</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Higher budget scale with security escrow</span>
              </li>
            </ul>

            <button onClick={onPostGigClick} className="btn btn-accent" style={{ marginTop: 'auto' }}>
              Create Project Gig
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
