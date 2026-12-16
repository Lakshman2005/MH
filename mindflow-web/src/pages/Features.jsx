import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Shield, Zap, Search, Bell, Download } from 'lucide-react';

const Features = () => {
  const allFeatures = [
    { icon: <Activity />, title: "Physiological Tracking", desc: "Real-time monitoring of heart rate variability and skin conductance levels." },
    { icon: <Shield />, title: "AI Anxiety Detection", desc: "LSTM-based neural networks that identify stress patterns with high precision." },
    { icon: <Zap />, title: "Personalized Insights", desc: "Tailored intervention strategies based on your unique physiological profile." },
    { icon: <Search />, title: "Smart Trends", desc: "Deep dive into your historical data to identify triggers and improvement areas." },
    { icon: <Bell />, title: "Smart Notifications", desc: "Receive gentle nudges to take a break when your stress levels begin to rise." },
    { icon: <Download />, title: "Data Export", desc: "Export your wellness reports for consultation with healthcare professionals." },
  ];

  return (
    <div className="features-page section-padding">
      <div className="container">
        <div className="section-header center">
          <h2>Full Feature Ecosystem</h2>
          <p>Everything you need to maintain your peak mental performance.</p>
        </div>

        <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginTop: '4rem' }}>
          {allFeatures.map((f, i) => (
            <motion.div 
              key={i} 
              className="card glass" 
              style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div style={{ width: '50px', height: '50px', background: 'var(--primary)', color: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                {f.icon}
              </div>
              <h3>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
