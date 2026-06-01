import React from 'react';

const jobs = [
  {
    title: 'Police Officer (PD)',
    department: 'Police Department',
    salary: '$150 per shift',
    description: 'Serve and protect the city. Enforce laws, patrol streets, respond to emergency calls.',
    requirements: ['Clean record', 'Age 18+', 'Pass interview']
  },
  {
    title: 'Emergency Medical Technician (MD)',
    department: 'Medical Department',
    salary: '$100-10000 per shift',
    description: 'Save lives and provide emergency medical care. Respond to 911 calls and manage hospital operations.',
    requirements: ['Medical training', 'Valid license', 'Pass medical exam']
  },
  {
    title: 'Mechanic',
    department: 'Civilian',
    salary: '$10000 per vehicle',
    description: 'Fix vehicles for citizens. Run your own garage and build a loyal customer base.',
    requirements: ['Mechanic tools', 'Garage access', 'Business sense']
  },
  {
    title: 'Taxi driver',
    department: 'Civilian',
    salary: '$2500 per ride',
    description: 'Transport citizens around the city. Great way to earn money and meet other players.',
    requirements: ['Taxi vehicle', 'Driving license', 'Professionalism']
  },
  {
    title: 'Thief',
    department: 'Criminal',
    salary: '$500+ per job',
    description: 'Plan heists and robberies. High risk, high reward lifestyle in the criminal underworld.',
    requirements: ['Criminal connections', 'Skills', 'No cop record']
  },
  {
    title: 'Gang Member (MC)',
    department: 'Motorcycle Club',
    salary: '$20000-10000 per job',
    description: 'Join a criminal organization. Engage in gang wars, drug trafficking, and territory control.',
    requirements: ['Invite only', 'Loyalty', 'Combat skills']
  }
];

export default function Jobs() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>💼 Job Opportunities</h1>
        <p>Find Your Perfect Career in Crime City</p>
      </div>

      <div className="grid">
        {jobs.map((job, index) => (
          <div key={index} className="card">
            <h3>{job.title}</h3>
            <p style={{ color: '#ff0000', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              {job.department} • {job.salary}
            </p>
            <p style={{ marginBottom: '1rem' }}>{job.description}</p>
            <h4 style={{ color: '#b0b0b0', marginTop: '1rem', marginBottom: '0.5rem' }}>Requirements:</h4>
            <ul style={{ color: '#888', marginLeft: '1.5rem', marginBottom: '1rem' }}>
              {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
            </ul>
            <button className="btn" style={{ width: '100%' }}>Apply for Position</button>
          </div>
        ))}
      </div>
    </div>
  );
}