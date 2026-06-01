import React from 'react';

const news = [
  {
    date: '2026-04-20',
    title: 'Server Update v1.5.9 Released',
    content: 'Major bug fixes and new features added. Improved performance and stability across all game modes.'
  },
  {
    date: '2026-04-15',
    title: 'New MC Chapter Established',
    content: 'Welcome the Southside Dragons MC to our server. Territory wars are now live!'
  },
  {
    date: '2026-04-10',
    title: 'Hospital Expansion Complete',
    content: 'Medical Department now has 5 new treatment rooms and an upgraded emergency ward.'
  },
  {
    date: '2026-04-05',
    title: 'Police Academy Applications Open',
    content: 'Join the PD and start your career in law enforcement. New officers needed!'
  }
];

export default function News() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>📰 Latest News & Updates</h1>
        <p>Stay Informed About Crime City</p>
      </div>

      <div>
        {news.map((item, index) => (
          <div key={index} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
              <h3>{item.title}</h3>
              <span style={{ color: '#888', fontSize: '0.9rem' }}>{item.date}</span>
            </div>
            <p>{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}