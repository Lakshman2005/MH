import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Activity, ArrowRight, CheckCircle } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero section-padding">
        <div className="container hero-container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="badge">AI-Powered Well-being</span>
            <h1>Unlock Your Potential with <span className="text-gradient">Smart Mental Monitoring</span></h1>
            <p>
              Harness the power of GSR and HRV data to track your mental well-being in real-time. 
              MindFlow AI helps students stay balanced, focused, and stress-free.
            </p>
            <div className="hero-btns">
              <a href="/monitoring" className="btn-primary">
                Get Started <ArrowRight size={20} />
              </a>
              <a href="/about" className="btn-secondary">
                Learn More
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="visual-card glass">
              <Activity className="floating-icon icon-1" size={40} />
              <Zap className="floating-icon icon-2" size={32} />
              <Shield className="floating-icon icon-3" size={36} />
              <div className="pulse-circle"></div>
              <img src="https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=600" alt="Mental Health" className="hero-img" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="features-preview section-padding">
        <div className="container">
          <div className="section-header center">
            <h2>Core Features</h2>
            <p>Designed for students, powered by advanced deep learning.</p>
          </div>

          <div className="features-grid">
            {[
              { icon: <Activity />, title: "Live Pulse Check", desc: "Real-time analysis of physiological signals (GSR/HRV)." },
              { icon: <Shield />, title: "Anxiety Detection", desc: "State-of-the-art LSTM models with 92% accuracy." },
              { icon: <Zap />, title: "Smart Interventions", desc: "Personalized suggestions to manage stress instantly." }
            ].map((f, i) => (
              <motion.div 
                key={i} 
                className="feature-card glass"
                whileHover={{ y: -10 }}
              >
                <div className="f-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats glass">
        <div className="container stats-container">
          <div className="stat-item">
            <h3>92%</h3>
            <p>Detection Accuracy</p>
          </div>
          <div className="stat-item">
            <h3>10ms</h3>
            <p>Latency</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Monitoring</p>
          </div>
          <div className="stat-item">
            <h3>5k+</h3>
            <p>Active Students</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
