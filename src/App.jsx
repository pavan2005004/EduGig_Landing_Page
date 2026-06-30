import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DualFlow from './components/DualFlow';
import GigBoard from './components/GigBoard';
import HowItWorks from './components/HowItWorks';
import Security from './components/Security';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('dark');
  const [activeSection, setActiveSection] = useState('home');

  // Manage Theme (Dark / Light)
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Section Observer on Scroll
  useEffect(() => {
    const sections = ['home', 'flow', 'gigs', 'how-it-works', 'security', 'testimonials'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // offset for nav bar

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePostGigClick = () => {
    const gigsSection = document.getElementById('gigs');
    if (gigsSection) {
      gigsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar 
        activeSection={activeSection} 
        theme={theme} 
        toggleTheme={toggleTheme}
        onPostGigClick={handlePostGigClick}
      />
      
      <main>
        <Hero onPostGigClick={handlePostGigClick} />
        <DualFlow onPostGigClick={handlePostGigClick} />
        <GigBoard />
        <HowItWorks />
        <Security />
        <Testimonials />
      </main>

      <Footer onPostGigClick={handlePostGigClick} />
    </>
  );
}

export default App;
