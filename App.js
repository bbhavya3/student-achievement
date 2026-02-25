import React, { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddAchievement from './pages/AddAchievement';
import Achievements from './pages/Achievements';

function App() {
  const [activeTab, setActiveTab] = useState('login');

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "#0f0c29",
      fontFamily: "'Poppins', sans-serif",
    }}>
      
      {/* Sidebar - Login ayyaka matrame show avvali */}
      {activeTab !== 'login' && (
        <div style={sidebarStyle}>
          <div style={logoStyle}>🏆 Student Portal</div>
          
          <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <button 
              onClick={() => setActiveTab('dashboard')} 
              style={activeTab === 'dashboard' ? { ...navButtonStyle, ...activeNavStyle } : navButtonStyle}
            >
              🏠 Dashboard
            </button>

            <button 
              onClick={() => setActiveTab('add')} 
              style={activeTab === 'add' ? { ...navButtonStyle, ...activeNavStyle } : navButtonStyle}
            >
              ➕ Add New
            </button>

            <button 
              onClick={() => setActiveTab('list')} 
              style={activeTab === 'list' ? { ...navButtonStyle, ...activeNavStyle } : navButtonStyle}
            >
              📜 My List
            </button>
          </nav>

          <div style={profileSection}>
            <div style={avatarStyle}>S</div>
            <div>
              <div style={{ fontSize: "14px", fontWeight: "bold", color: "#fff" }}>
                Student Name
              </div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)" }}>
                View Profile
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {activeTab === 'login' && <Login onLogin={() => setActiveTab('dashboard')} />}
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'add' && <AddAchievement />}
        {activeTab === 'list' && <Achievements />}
      </div>

    </div>
  );
}

/* Styles */

const sidebarStyle = {
  width: "260px",
  background: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(20px)",
  borderRight: "1px solid rgba(255, 255, 255, 0.1)",
  padding: "40px 20px",
  display: "flex",
  flexDirection: "column",
  height: "100vh",
  position: "sticky",
  top: 0,
};

const logoStyle = {
  fontSize: "22px",
  fontWeight: "bold",
  color: "#fff",
  marginBottom: "40px",
};

const navButtonStyle = {
  background: "transparent",
  border: "none",
  color: "rgba(255, 255, 255, 0.6)",
  padding: "14px 18px",
  textAlign: "left",
  fontSize: "15px",
  borderRadius: "12px",
  cursor: "pointer",
  transition: "all 0.3s ease",
  fontWeight: "500",
};

const activeNavStyle = {
  background: "rgba(102, 126, 234, 0.15)",
  color: "#667eea",
  fontWeight: "600",
};

const profileSection = {
  marginTop: "auto",
  padding: "20px 10px",
  borderTop: "1px solid rgba(255,255,255,0.05)",
  display: "flex",
  alignItems: "center",
  gap: "12px"
};

const avatarStyle = {
  width: "35px",
  height: "35px",
  borderRadius: "50%",
  background: "linear-gradient(45deg, #667eea, #764ba2)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: "bold",
  color: "#fff"
};

export default App;
