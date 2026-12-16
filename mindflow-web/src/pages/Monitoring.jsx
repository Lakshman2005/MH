import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Activity, AlertCircle, CheckCircle, Play, Square, RefreshCcw } from 'lucide-react';
import './Monitoring.css';

const Monitoring = () => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [data, setData] = useState([]);
  const [status, setStatus] = useState('Stable'); // Stable, High Arousal, Potential Anxiety
  const [metrics, setMetrics] = useState({ hrv: 0, gsr: 0, stressLevel: 0 });
  const intervalRef = useRef(null);

  // Simulate real-time data
  useEffect(() => {
    if (isMonitoring) {
      intervalRef.current = setInterval(() => {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const newGsr = (Math.random() * 2 + 5).toFixed(2); // Simulate GSR (uS)
        const newHrv = (Math.random() * 20 + 60).toFixed(0); // Simulate HRV (ms)
        const stress = (Math.random() * 100).toFixed(0);

        setData(prev => {
          const newData = [...prev, { time: timestamp, gsr: parseFloat(newGsr), hrv: parseInt(newHrv) }];
          if (newData.length > 20) return newData.slice(1);
          return newData;
        });

        setMetrics({ gsr: newGsr, hrv: newHrv, stressLevel: stress });

        // Simple status logic for simulation
        if (stress > 80) setStatus('Potential Anxiety');
        else if (stress > 60) setStatus('High Arousal');
        else setStatus('Stable');

      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isMonitoring]);

  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
    if (!isMonitoring) setData([]);
  };

  return (
    <div className="monitoring-page section-padding">
      <div className="container">
        <div className="section-header">
          <h2>Pulse Check Session</h2>
          <p>Real-time physiological signal analysis powered by AL-LSTM.</p>
        </div>

        <div className="monitoring-grid">
          {/* Controls & Metrics */}
          <div className="monitoring-sidebar">
            <div className="card glass status-card">
              <h3>System Status</h3>
              <div className={`status-indicator ${status.toLowerCase().replace(' ', '-')}`}>
                {status === 'Stable' && <CheckCircle className="pulse-icon" />}
                {status === 'High Arousal' && <Activity className="pulse-icon" />}
                {status === 'Potential Anxiety' && <AlertCircle className="pulse-icon" />}
                <span>{status}</span>
              </div>
              <button className={`btn-monitor ${isMonitoring ? 'btn-stop' : 'btn-start'}`} onClick={toggleMonitoring}>
                {isMonitoring ? <><Square size={18} /> Stop Session</> : <><Play size={18} /> Start Session</>}
              </button>
            </div>

            <div className="metrics-grid">
              <div className="metric-card glass">
                <p className="m-label">GSR (uS)</p>
                <p className="m-value">{metrics.gsr}</p>
              </div>
              <div className="metric-card glass">
                <p className="m-label">HRV (ms)</p>
                <p className="m-value">{metrics.hrv}</p>
              </div>
              <div className="metric-card glass">
                <p className="m-label">Stress Index</p>
                <p className="m-value">{metrics.stressLevel}%</p>
              </div>
            </div>
          </div>

          {/* Main Graph Area */}
          <div className="monitoring-main glass">
            <div className="chart-header">
              <h3>Live Signal Stream</h3>
              <div className="chart-legend">
                <span className="dot gsr-dot"></span> GSR
                <span className="dot hrv-dot"></span> HRV
              </div>
            </div>
            
            <div className="chart-container">
              {!isMonitoring && data.length === 0 ? (
                <div className="chart-placeholder">
                  <RefreshCcw size={48} />
                  <p>Start a session to visualize data</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ccc" vertical={false} />
                    <XAxis dataKey="time" hide />
                    <YAxis yAxisId="left" orientation="left" stroke="var(--primary)" />
                    <YAxis yAxisId="right" orientation="right" stroke="var(--secondary)" />
                    <Tooltip 
                      contentStyle={{ background: 'var(--surface)', border: 'none', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      labelStyle={{ color: 'var(--text-main)' }}
                    />
                    <Line 
                      yAxisId="left" 
                      type="monotone" 
                      dataKey="gsr" 
                      stroke="var(--primary)" 
                      strokeWidth={3} 
                      dot={false} 
                      animationDuration={300}
                    />
                    <Line 
                      yAxisId="right" 
                      type="monotone" 
                      dataKey="hrv" 
                      stroke="var(--secondary)" 
                      strokeWidth={3} 
                      dot={false} 
                      animationDuration={300}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        {/* AI Interpretation */}
        <AnimatePresence>
          {isMonitoring && (
            <motion.div 
              className="ai-insights card glass"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <h3>AI Interpretation</h3>
              <p>
                {status === 'Stable' && "Physiological indicators show a relaxed state. No intervention required."}
                {status === 'High Arousal' && "Elevated sympathetic nervous system activity detected. Consider a 2-minute breathing exercise."}
                {status === 'Potential Anxiety' && "Strong biomarkers of anxiety detected. We've notified your designated counselor and suggested an immediate mindfulness break."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Monitoring;
