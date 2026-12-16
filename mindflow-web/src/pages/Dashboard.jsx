import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Calendar, TrendingUp, UserCheck, Clock } from 'lucide-react';

const Dashboard = () => {
  const historicalData = [
    { day: 'Mon', anxiety: 20, studyTime: 4 },
    { day: 'Tue', anxiety: 45, studyTime: 6 },
    { day: 'Wed', anxiety: 80, studyTime: 8 },
    { day: 'Thu', anxiety: 30, studyTime: 5 },
    { day: 'Fri', anxiety: 15, studyTime: 3 },
    { day: 'Sat', anxiety: 10, studyTime: 2 },
    { day: 'Sun', anxiety: 5, studyTime: 1 },
  ];

  return (
    <div className="dashboard-page section-padding">
      <div className="container">
        <div className="section-header">
          <h2>My Wellness Dashboard</h2>
          <p>Long-term trends and analytical insights into your mental health.</p>
        </div>

        <div className="dashboard-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { icon: <Calendar />, label: "Days Tracked", value: "14" },
            { icon: <TrendingUp />, label: "Avg. Anxiety", value: "24%" },
            { icon: <UserCheck />, label: "Session Rating", value: "4.8/5" },
            { icon: <Clock />, label: "Focus Hours", value: "42h" },
          ].map((s, i) => (
            <div key={i} className="card glass" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{s.icon}</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{s.label}</p>
              <h3 style={{ fontSize: '1.8rem' }}>{s.value}</h3>
            </div>
          ))}
        </div>

        <div className="dashboard-charts grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div className="card glass" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Weekly Anxiety Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="colorAnx" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="anxiety" stroke="var(--primary)" fillOpacity={1} fill="url(#colorAnx)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card glass" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Study Hours vs Stress</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="studyTime" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
