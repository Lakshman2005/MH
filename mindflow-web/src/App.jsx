import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import Monitoring from './pages/Monitoring';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';
import './index.css';

const Footer = () => (
  <footer className="section-padding glass" style={{ marginTop: '5rem', borderTop: '1px solid var(--border)' }}>
    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
      <div>
        <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>MindFlow AI</h3>
        <p style={{ color: 'var(--text-muted)' }}>Empowering student well-being through AI.</p>
      </div>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <a href="/" style={{ color: 'var(--text-muted)' }}>Home</a>
        <a href="/about" style={{ color: 'var(--text-muted)' }}>About</a>
        <a href="/contact" style={{ color: 'var(--text-muted)' }}>Contact</a>
        <a href="/privacy" style={{ color: 'var(--text-muted)' }}>Privacy</a>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        © 2026 MindFlow AI. Built with ❤️ for MBU Students.
      </p>
    </div>
  </footer>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main style={{ marginTop: '80px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/monitoring" element={<Monitoring />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
