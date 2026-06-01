import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Rules from './pages/Rules';
import Staff from './pages/Staff';
import News from './pages/News';
import Downloads from './pages/Downloads';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home />;
      case 'jobs': return <Jobs />;
      case 'rules': return <Rules />;
      case 'staff': return <Staff />;
      case 'news': return <News />;
      case 'downloads': return <Downloads />;
      default: return <Home />;
    }
  };

  return (
    <div className="App">
      <Navbar setCurrentPage={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;