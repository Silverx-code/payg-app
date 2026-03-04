import React, { useState, useEffect } from 'react';
import WelcomePage from './pages/WelcomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';

const App = () => {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Restore existing session from localStorage
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    const userId = localStorage.getItem('userId');

    if (token && username) {
      setUser({ token, username, userId });
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem('token', userData.token);
    localStorage.setItem('username', userData.username);
    localStorage.setItem('userId', userData.userId);
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    setUser(null);
    setCurrentPage('welcome');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  switch (currentPage) {
    case 'welcome':
      return <WelcomePage onNavigate={handleNavigate} />;
    case 'login':
      return <LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />;
    case 'signup':
      return <SignupPage onNavigate={handleNavigate} onLogin={handleLogin} />;
    case 'dashboard':
      return <DashboardPage user={user} onLogout={handleLogout} />;
    default:
      return <WelcomePage onNavigate={handleNavigate} />;
  }
};

export default App;