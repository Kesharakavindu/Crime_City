import React from 'react';

export default function Navbar({ setCurrentPage }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">🔴 CRIME CITY</div>
        <ul className="nav-links">
          <li><button onClick={() => setCurrentPage('home')}>Home</button></li>
          <li><button onClick={() => setCurrentPage('jobs')}>Jobs</button></li>
          <li><button onClick={() => setCurrentPage('rules')}>Rules</button></li>
          <li><button onClick={() => setCurrentPage('staff')}>Staff</button></li>
          <li><button onClick={() => setCurrentPage('news')}>News</button></li>
          <li><button onClick={() => setCurrentPage('downloads')}>Downloads</button></li>
        </ul>
      </div>
    </nav>
  );
}