import React, { useState } from 'react';

// Initial Mock Database
const initialAssignments = [
  {
    id: 'a1',
    title: 'React Custom Hooks Refactoring',
    category: 'Computer Science',
    budget: 80,
    description: 'Refactor 4 legacy class components into modern functional components using custom hooks (useAuth, useFetch). Deliver clean code conforming to ESLint standards.',
    author: 'Liam T. (Stanford)',
    timeLeft: '18 hours left',
    difficulty: 'Medium'
  },
  {
    id: 'a2',
    title: 'Linear Algebra Problem Set 3',
    category: 'Mathematics',
    budget: 35,
    description: 'Provide step-by-step written solutions for 8 problems covering eigenvalues, vector spaces, and linear transformations. LaTeX format preferred.',
    author: 'Chloe J. (Yale)',
    timeLeft: '8 hours left',
    difficulty: 'Easy'
  },
  {
    id: 'a3',
    title: 'Ethics Essay: AI in Healthcare',
    category: 'Writing & Literature',
    budget: 60,
    description: 'Write a 2,000-word argumentative essay debating the moral responsibility of AI diagnostic tools. Needs at least 5 peer-reviewed sources. MLA format.',
    author: 'Noah P. (Columbia)',
    timeLeft: '2 days left',
    difficulty: 'Hard'
  },
  {
    id: 'a4',
    title: 'Python Scraper for Retail Data',
    category: 'Computer Science',
    budget: 75,
    description: 'Develop a Python script using BeautifulSoup or Scrapy to extract pricing and stock data from a specified e-commerce website. Save outputs into an structured CSV file.',
    author: 'Sophia L. (NYU)',
    timeLeft: '12 hours left',
    difficulty: 'Medium'
  },
  {
    id: 'a5',
    title: 'Financial Ratios Worksheet',
    category: 'Business & Finance',
    budget: 45,
    description: 'Compute liquidity, leverage, and profitability ratios using the provided Q1 balance sheet. Detail the formulas and provide brief summaries of performance.',
    author: 'Mason W. (Berkeley)',
    timeLeft: '1 day left',
    difficulty: 'Easy'
  }
];

const initialProjects = [
  {
    id: 'p1',
    title: 'Full-Stack MERN Learning Platform',
    category: 'Computer Science',
    budget: 1200,
    description: 'Build a lightweight Learning Management System. Features include auth, dashboard, video progression tracking, and Stripe checkout simulation. Git repo required.',
    author: 'Harvard EdTech Club',
    timeLeft: '6 days left',
    difficulty: 'Hard'
  },
  {
    id: 'p2',
    title: 'Autonomous Robotics Drone Controller',
    category: 'Engineering',
    budget: 850,
    description: 'Write a ROS2 node in C++ or Python to control drone altitude using simulated ultrasonic sensor streams. Must pass safety validation scripts.',
    author: 'RoboClub (MIT)',
    timeLeft: '4 days left',
    difficulty: 'Hard'
  },
  {
    id: 'p3',
    title: 'Decentralized Voting Smart Contracts',
    category: 'Computer Science',
    budget: 950,
    description: 'Develop secure Solidity voting contracts. Features: quadratic voting, delegate voting, gas-optimization. Deploy on Sepolia and write basic Hardhat tests.',
    author: 'Blockchain Club (Austin)',
    timeLeft: '3 days left',
    difficulty: 'Hard'
  },
  {
    id: 'p4',
    title: 'Market Research Pitch Deck & Model',
    category: 'Business & Finance',
    budget: 500,
    description: 'Create a 15-slide PowerPoint pitch deck and detailed Excel financial model (3-year forecasting) for an eco-friendly consumer goods startup.',
    author: 'James D. (Wharton)',
    timeLeft: '5 days left',
    difficulty: 'Medium'
  },
  {
    id: 'p5',
    title: 'Airfoil Wingspan CFD Simulation',
    category: 'Engineering',
    budget: 700,
    description: 'Perform a 3D CFD analysis on a custom wing configuration in OpenFOAM. Provide lift/drag coefficients, velocity streamlines, and pressure maps.',
    author: 'AeroTeam (Purdue)',
    timeLeft: '2 days left',
    difficulty: 'Medium'
  }
];

const newGigsPool = [
  {
    title: 'Database Schema Normalization',
    category: 'Computer Science',
    budget: 90,
    description: 'Normalize an un-normalized retail database into 3NF. Provide SQL schema scripts, ER diagram, and explanation of dependencies.',
    author: 'Elena R. (Duke)',
    timeLeft: '20 hours left',
    difficulty: 'Medium'
  },
  {
    title: 'Discrete Math Exam Review Sheet',
    category: 'Mathematics',
    budget: 50,
    description: 'Summarize key theorems and solve 5 sample proof questions in induction, set theory, and combinatorics. Clean handwriting or LaTeX.',
    author: 'Brian G. (Cornell)',
    timeLeft: '1 day left',
    difficulty: 'Medium'
  },
  {
    title: 'English Lit Critique Paper',
    category: 'Writing & Literature',
    budget: 40,
    description: 'Write a 1,200-word literary critique analyzing symbolism in Shirley Jackson’s "The Lottery". Chicago style formatting.',
    author: 'Anna B. (UChicago)',
    timeLeft: '2 days left',
    difficulty: 'Easy'
  },
  {
    title: 'IoT Smart Home Dashboard App',
    category: 'Computer Science',
    budget: 1100,
    description: 'Create a responsive React dashboard that consumes simulated MQTT streams of temperature and lighting. Nice charts and settings page.',
    author: 'IoT Lab (Georgia Tech)',
    timeLeft: '7 days left',
    difficulty: 'Hard'
  }
];

export default function GigBoard() {
  const [activeTab, setActiveTab] = useState('assignments'); // 'assignments' | 'projects'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [assignments, setAssignments] = useState(initialAssignments);
  const [projects, setProjects] = useState(initialProjects);
  const [claimedGigs, setClaimedGigs] = useState({});
  const [expandedGigs, setExpandedGigs] = useState({});

  const simulateNewGig = () => {
    if (newGigsPool.length === 0) return;
    const randomIndex = Math.floor(Math.random() * newGigsPool.length);
    const selectedTemplate = newGigsPool[randomIndex];
    
    const isProject = selectedTemplate.budget >= 500;
    const newId = (isProject ? 'p' : 'a') + (Math.floor(Math.random() * 900) + 100);
    const newGig = {
      id: newId,
      ...selectedTemplate
    };

    if (isProject) {
      setProjects([newGig, ...projects]);
      setActiveTab('projects');
    } else {
      setAssignments([newGig, ...assignments]);
      setActiveTab('assignments');
    }
  };

  const handleTakeTask = (id) => {
    setClaimedGigs(prev => ({
      ...prev,
      [id]: true
    }));
  };

  const toggleExpand = (id) => {
    setExpandedGigs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const categories = ['All', 'Computer Science', 'Mathematics', 'Writing & Literature', 'Business & Finance', 'Engineering'];

  const getFilteredGigs = () => {
    const list = activeTab === 'assignments' ? assignments : projects;
    return list.filter(gig => {
      const matchesCategory = selectedCategory === 'All' || gig.category === selectedCategory;
      const matchesSearch = gig.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            gig.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            gig.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  const currentGigs = getFilteredGigs();

  return (
    <section id="gigs" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="badge badge-accent" style={{ marginBottom: '1rem' }}>Peer-to-Peer Market</span>
            <h2>Active Gig Board</h2>
            <p style={{ maxWidth: '500px', marginTop: '0.5rem' }}>
              Explore assignments and project gigs posted by students. Browse requirements and claim tasks directly to start working.
            </p>
          </div>
          
          <button onClick={simulateNewGig} className="btn btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
            Simulate New Post
          </button>
        </div>

        {/* Dashboard Frame */}
        <div className="dashboard-container">
          <div className="dashboard-header">
            <div className="dashboard-tabs">
              <button 
                onClick={() => { setActiveTab('assignments'); setSelectedCategory('All'); }} 
                className={`dashboard-tab ${activeTab === 'assignments' ? 'active' : ''}`}
              >
                Assignment Gigs
              </button>
              <button 
                onClick={() => { setActiveTab('projects'); setSelectedCategory('All'); }} 
                className={`dashboard-tab ${activeTab === 'projects' ? 'active' : ''}`}
              >
                Project Gigs
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flex: '1', maxWidth: '350px', marginLeft: 'auto' }}>
              <input 
                type="text" 
                placeholder="Search gigs..." 
                className="form-control" 
                style={{ width: '100%', padding: '0.5rem 1rem', fontSize: '0.85rem', marginBottom: 0 }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div style={{ background: 'var(--bg-tertiary)', padding: '1rem 2rem', borderBottom: '1px solid var(--border-muted)' }}>
            <div className="dashboard-filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="dashboard-grid">
            {currentGigs.length > 0 ? (
              currentGigs.map((gig) => {
                const isClaimed = !!claimedGigs[gig.id];
                const isExpanded = !!expandedGigs[gig.id];
                
                return (
                  <div key={gig.id} className="glass-panel gig-card" style={{ height: isExpanded ? 'auto' : '260px' }}>
                    <div>
                      <div className="gig-card-top">
                        <span className={`badge ${activeTab === 'assignments' ? 'badge-primary' : 'badge-secondary'}`}>
                          {gig.category}
                        </span>
                        <span className="gig-budget">${gig.budget}</span>
                      </div>
                      <h4 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>
                        {gig.title}
                      </h4>
                      <p className="gig-desc" style={{ WebkitLineClamp: isExpanded ? 'initial' : '3', marginBottom: '1rem' }}>
                        {gig.description}
                      </p>
                    </div>

                    <div style={{ marginTop: 'auto' }}>
                      <div className="gig-tags">
                        <span className="badge" style={{ fontSize: '0.65rem' }}>{gig.timeLeft}</span>
                        <span className="badge" style={{ fontSize: '0.65rem' }}>{gig.difficulty}</span>
                        <span className="badge" style={{ 
                          fontSize: '0.65rem', 
                          color: isClaimed ? 'var(--secondary)' : 'var(--accent)', 
                          borderColor: isClaimed ? 'rgba(168, 85, 247, 0.2)' : 'rgba(16, 185, 129, 0.2)' 
                        }}>
                          {isClaimed ? '✓ Claimed' : 'Available'}
                        </span>
                      </div>

                      <div className="gig-footer" style={{ borderTop: '1px solid var(--border-muted)', paddingTop: '1rem' }}>
                        <div className="gig-author">
                          <span className="avatar">{gig.author[0]}</span>
                          <span>{gig.author}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button onClick={() => toggleExpand(gig.id)} className="btn btn-secondary btn-sm" style={{ padding: '0.4rem 0.8rem' }}>
                            {isExpanded ? 'Collapse' : 'Details'}
                          </button>
                          <button 
                            onClick={() => handleTakeTask(gig.id)} 
                            className={`btn ${isClaimed ? 'btn-secondary' : 'btn-accent'} btn-sm`}
                            style={{ padding: '0.4rem 0.8rem' }}
                            disabled={isClaimed}
                          >
                            {isClaimed ? 'Claimed' : 'Take Task'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" x2="16.65" y1="21" y2="16.65"/>
                </svg>
                <h4 style={{ color: 'var(--text-secondary)' }}>No matching gigs found</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Try modifying your filters or search keywords.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
