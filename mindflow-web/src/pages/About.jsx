import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, BookOpen, Brain } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page section-padding">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>About MindFlow AI</h2>
          <p>Revolutionizing student mental health through objective physiological monitoring.</p>
        </motion.div>

        <div className="about-content grid-2">
          <div className="about-text">
            <h3>The Diagnostic Gap</h3>
            <p>
              Traditional mental health assessments rely on subjective self-reporting, which can be inconsistent 
              and delayed. Students often only seek help when they are in crisis.
            </p>
            <p>
              MindFlow AI bridges this gap by providing continuous, objective monitoring of physiological 
              biomarkers like GSR and HRV, allowing for early detection and proactive intervention.
            </p>
            
            <div className="values-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '3rem' }}>
              <div className="value-item">
                <Target color="var(--primary)" />
                <h4>Our Purpose</h4>
                <p>To reduce the student mental health crisis through AI-driven insights.</p>
              </div>
              <div className="value-item">
                <Brain color="var(--secondary)" />
                <h4>Our Tech</h4>
                <p>Deep Learning models (LSTM) trained on clinical datasets.</p>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="card glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600" alt="Meditation" style={{ width: '100%', borderRadius: 'var(--radius)' }} />
              <p style={{ marginTop: '1.5rem', fontWeight: '500' }}>
                "The goal is to turn data into information, and information into insight."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
