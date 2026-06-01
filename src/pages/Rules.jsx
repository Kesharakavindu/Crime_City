import React, { useState } from 'react';

const rulesSections = {
  roleplay: [
    'Always stay in character',
    'No metagaming (using OOC information IC)',
    'No powergaming (forcing actions on other players)',
    'Be respectful to all players',
    'Report rule violations to staff',
    'No RDM (Random DeathMatch)',
    'No VDM (Vehicle DeathMatch)',
    'Roleplay injuries realistically'
  ],
  pd: [
    'Officers must follow the law',
    'Only arrest for valid crimes',
    'Perform proper traffic stops',
    'Use sirens when responding',
    'Execute warrants correctly',
    'Minimum 2 officers for raids',
    'Report all arrests',
    'Maintain professionalism at all times'
  ],
  md: [
    'Must treat all patients equally',
    'Respond to emergency calls quickly',
    'Charge realistic medical fees',
    'Maintain patient confidentiality',
    'Follow medical protocols',
    'Keep equipment organized',
    'Report suspicious injuries',
    'Work as a team'
  ],
  mc: [
    'Respect MC territory',
    'No killing without reason',
    'Settle disputes in RP way',
    'Loyalty to your club',
    'No betrayal of club members',
    'Participate in club activities',
    'Respect other MC chapters',
    'Enforce club rules strictly'
  ]
};

export default function Rules() {
  const [activeSection, setActiveSection] = useState('roleplay');

  return (
    <div className="page-container">
      <div className="hero">
        <h1>📜 Server Rules</h1>
        <p>Read and understand all rules before playing</p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {Object.keys(rulesSections).map(section => (
            <button
              key={section}
              className={`btn ${activeSection === section ? '' : 'btn-secondary'}`}
              onClick={() => setActiveSection(section)}
            >
              {section.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="card">
          <h2 style={{ color: '#ff0000', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
            {activeSection} Rules
          </h2>
          <ol style={{ color: '#b0b0b0', lineHeight: '2' }}>
            {rulesSections[activeSection].map((rule, i) => (
              <li key={i} style={{ marginBottom: '0.8rem' }}>
                <span style={{ color: '#ff0000' }}>•</span> {rule}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="card" style={{ background: 'rgba(255, 0, 0, 0.1)', borderColor: '#ff0000' }}>
        <h3>⚠️ Violation Penalties</h3>
        <p>First Warning • Second Warning • Mute/Jail • Ban (7 days) • Permanent Ban</p>
      </div>
    </div>
  );
}