import React from 'react';

export default function Downloads() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>📥 Download & Connect</h1>
        <p>Get Started with Crime City Roleplay</p>
      </div>

      <div className="grid">
        <div className="card">
          <h3>🎮 Multi Theft Auto</h3>
          <p>First, download and install Multi Theft Auto (MTA:SA) - the mod framework for GTA.</p>
          <button className="btn" onClick={() => window.open('https://multitheftauto.com/', '_blank')}>
            Download MTA
          </button>
        </div>

        <div className="card">
          <h3>🌐 Server Connection</h3>
          <p>Our Server Address: crime-city.mta-server.com:22003</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Copy this address and connect through MTA launcher</p>
          <button className="btn">Copy Address</button>
        </div>

        <div className="card">
          <h3>💬 Discord Server</h3>
          <p>Join our Discord community for support, announcements, and socializing.</p>
          <button className="btn" onClick={() => window.location.href = 'https://discord.gg/aUVPA6Zc'}>
            Join Discord
          </button>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>📋 Setup Guide</h3>
        <ol style={{ color: '#b0b0b0', lineHeight: '2', marginLeft: '2rem' }}>
          <li>Download Multi Theft Auto from the official website</li>
          <li>Install MTA:SA on your computer</li>
          <li>Launch MTA Launcher</li>
          <li>Click "Add Favorite Server"</li>
          <li>Enter: <code style={{ background: 'rgba(0,0,0,0.5)', padding: '0.2rem 0.5rem' }}>crime-city.mta-server.com:22003</code></li>
          <li>Click Connect and create your character</li>
          <li>Join our Discord and introduce yourself</li>
        </ol>
      </div>

      <div className="card" style={{ background: 'rgba(88, 101, 242, 0.15)', borderColor: '#5865F2', marginTop: '2rem' }}>
        <h3>🎙️ Need Help?</h3>
        <p>Have questions or technical issues? Our support team is ready to help on Discord!</p>
        <button className="btn" onClick={() => window.location.href = 'https://discord.gg/aUVPA6Zc'}>
          Get Support on Discord
        </button>
      </div>
    </div>
  );
}