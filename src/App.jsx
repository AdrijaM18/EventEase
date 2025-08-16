import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import CreateEvent from './components/createEvent';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const savedUser = localStorage.getItem('eventease_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('eventease_user', JSON.stringify(userData));
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('eventease_user');
    setCurrentPage('home');
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {currentPage === 'home' && (
        <Home onLogin={handleLogin} />
      )}
      
      {currentPage === 'dashboard' && user && (
        <Dashboard 
          user={user} 
          onLogout={handleLogout}
          onNavigate={navigateTo}
        />
      )}
      
      {currentPage === 'createEvent' && user && (
        <CreateEvent 
          user={user}
          onNavigate={navigateTo}
        />
      )}
    </div>
  );
}

export default App;