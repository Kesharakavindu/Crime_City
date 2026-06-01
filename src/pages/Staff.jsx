import React from 'react';

const staffMembers = [
  {
    name: 'FALCON',
    position: 'Server Owner & Lead Manager',
    role: 'Lead Management',
    emoji: '👑'
  },
  {
    name: 'Mr.Pappa',
    position: 'Co-Manager & Content Creator',
    role: 'Lead Management',
    emoji: '⚡'
  },
  {
    name: 'S3CR4T',
    position: 'Administrator & Developer',
    role: 'Lead Management',
    emoji: '🔧'
  }
];

export default function Staff() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>👥 Meet Our Staff Team</h1>
        <p>The People Behind Crime City Roleplay</p>
      </div>

      <div className="grid">
        {staffMembers.map((member, index) => (
          <div key={index} className="staff-card">
            <div className="staff-avatar">{member.emoji}</div>
            <h3>{member.name}</h3>
            <p style={{ color: '#ff0000', marginBottom: '0.5rem' }}>{member.role}</p>
            <p>{member.position}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>📞 Contact Staff</h3>
        <p>Have issues or suggestions? Contact our staff team on Discord!</p>
        <button className="btn" onClick={() => window.location.href = 'https://discord.gg/aUVPA6Zc'}>
          Join Discord Server
        </button>
      </div>
    </div>
  );
}