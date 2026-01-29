import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Landing from './pages/Landing';
import './index.css';
import { LogOut } from 'lucide-react';

function App() {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) setAuth(JSON.parse(user));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth(null);
  };

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <Link to="/" className="nav-brand" style={{ textDecoration: 'none' }}>MediMonitor AI</Link>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {auth ? (
              <>
                <span style={{ color: 'var(--text-secondary)' }}>Dr. {auth.username}</span>
                <button onClick={handleLogout} className="btn" style={{ padding: '0.5rem', background: 'transparent' }}>
                  <LogOut size={20} color="var(--status-critical)" />
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/login" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Login</Link>
                <Link to="/register" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>Register</Link>
              </div>
            )}
          </div>
        </nav>

        <Routes>
          <Route path="/" element={auth ? <Navigate to="/dashboard" /> : <Landing />} />
          <Route path="/login" element={!auth ? <Login setAuth={setAuth} /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!auth ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={auth ? <Dashboard /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
