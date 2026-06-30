import React, { useState } from 'react';

const mockTestimonials = [
  {
    quote: "I made $1,400 last month solving Python and React assignments. It fits perfectly around my classes, doesn't interfere with my study time, and literally paid for my new mechanical keyboard and rent.",
    name: "Rohan M.",
    college: "Penn State University",
    role: "Solver (Computer Science)",
    avatarLetter: "R"
  },
  {
    quote: "My final graduation project requirements were completely overwhelming. I posted a gig on EduGig and hired an aerospace student who set up my CFD simulations in 3 days. Got an A on my thesis!",
    name: "Clara E.",
    college: "Georgia Tech",
    role: "Poster (Mechanical Engineering)",
    avatarLetter: "C"
  },
  {
    quote: "I was totally lost in my Calculus III proofs. Posted a quick $45 assignment. A math honors peer from Cornell accepted, solved all the problems with explanations, and even did a quick video walkthrough.",
    name: "Tyler B.",
    college: "NYU",
    role: "Poster (Economics)",
    avatarLetter: "T"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? mockTestimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === mockTestimonials.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = mockTestimonials[activeIndex];

  return (
    <section id="testimonials" className="section bg-secondary-wrapper">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>Student Success Stories</span>
          <h2>Loved by Students</h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto 0' }}>
            Hear from posters who saved their grades and solvers who earned extra pocket money on their own schedule.
          </p>
        </div>

        <div className="testimonials-slider">
          <div className="glass-panel testimonial-card hover-lift">
            {/* Quote Icon SVG */}
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ color: 'var(--secondary)', opacity: 0.3 }}>
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v4c0 1.25.75 2 2 2h3c0 2.25-1.75 5-4 6v3Zm11 0c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v4c0 1.25.75 2 2 2h3c0 2.25-1.75 5-4 6v3Z"/>
            </svg>
            
            <blockquote className="testimonial-quote">
              "{activeTestimonial.quote}"
            </blockquote>

            <div className="testimonial-user">
              <div className="testimonial-avatar">
                {activeTestimonial.avatarLetter}
              </div>
              <strong style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>{activeTestimonial.name}</strong>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{activeTestimonial.college}</span>
              <span className="badge badge-primary" style={{ fontSize: '0.7rem', marginTop: '0.5rem' }}>
                {activeTestimonial.role}
              </span>
            </div>
          </div>

          <div className="testimonial-slider-controls">
            <button className="control-btn" onClick={handlePrev} aria-label="Previous story">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" x2="5" y1="12" y2="12"/>
                <polyline points="12 19 5 12 12 5"/>
              </svg>
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {mockTestimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    width: activeIndex === idx ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '9999px',
                    background: activeIndex === idx ? 'var(--primary)' : 'var(--border-muted)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)'
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button className="control-btn" onClick={handleNext} aria-label="Next story">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" x2="19" y1="12" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
