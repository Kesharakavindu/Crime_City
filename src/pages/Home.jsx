import React from 'react';

export default function Home() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>🎮 Welcome to Crime City Roleplay</h1>
        <p>The Ultimate MTA Roleplay Experience</p>
        <p style={{ fontSize: '0.95rem', marginTop: '1rem', color: '#888' }}>
          Join our immersive roleplay community where every decision matters
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => window.location.href = 'https://discord.gg/aUVPA6Zc'}>
            Join Discord
          </button>
          <button className="btn btn-secondary">Apply Now</button>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h3>👮 Realistic Roleplay</h3>
          <p>Experience a living, breathing city with realistic rules, jobs, and interactions. Every action has consequences in our detailed roleplay world.</p>
        </div>
        <div className="card">
          <h3>💼 Multiple Careers</h3>
          <p>Choose from diverse job opportunities including Law Enforcement, Medical, Civilian, and Criminal careers. Build your empire or serve and protect.</p>
        </div>
        <div className="card">
          <h3>👥 Active Community</h3>
          <p>Join thousands of players in a welcoming community. Make friends, form gangs, start businesses, and create unforgettable stories together.</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>📋 Server Status</h3>
        <p>🟢 Server is ONLINE | Players: 42/100 | Version: 1.5.9</p>
      </div>
    </div>
  );
}