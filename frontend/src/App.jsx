import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/AdminLayout';
import Dashboard from './components/Dashboard';
import Documents from './components/Documents';
import AttendancePage from './components/AttendancePage';
import CutiPage from './components/CutiPage';
import ProfilePage from './components/ProfilePage';
import LoginPage from './components/LoginPage';
import LandingPage from './components/LandingPage';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
              <Navigate to="/admin/dashboard" /> : 
              <LoginPage onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/admin/*" 
            element={
              isAuthenticated ? 
              <AdminLayout user={user} onLogout={handleLogout}>
                <Routes>
                  <Route path="dashboard" element={<Dashboard user={user} />} />
                  <Route path="documents" element={<Documents />} />
                  <Route path="attendance" element={<AttendancePage />} />
                  <Route path="cuti" element={<CutiPage />} />
                  <Route path="profile" element={<ProfilePage user={user} />} />
                </Routes>
              </AdminLayout> : 
              <Navigate to="/login" />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
