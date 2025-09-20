import React, { useState } from 'react';
import './Sidebar.css';

function Sidebar({ onNavigate }) {
  // State to track if the sidebar is open or closed
  const [isOpen, setIsOpen] = useState(true);
  // State to track the active navigation item
  const [activeNav, setActiveNav] = useState('home');

  // Function to toggle sidebar open/close
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // Function to handle navigation item click
  const handleNavClick = (navItem) => {
    setActiveNav(navItem);
    if (onNavigate) {
      onNavigate(navItem);
    }
  };

  return (
    <div className={`sidebar-container ${isOpen ? 'open' : 'closed'}`}>
      {/* Hamburger menu button */}
      <div className="hamburger-menu" onClick={toggleSidebar}>
        <div className="hamburger-line"></div>
        <div className="hamburger-line"></div>
        <div className="hamburger-line"></div>
      </div>
      
      {/* Sidebar navigation items */}
      <div className="sidebar-content">
        <div 
          className={`nav-item ${activeNav === 'home' ? 'active' : ''}`}
          onClick={() => handleNavClick('home')}
        >
          Home
        </div>
        <div 
          className={`nav-item ${activeNav === 'about' ? 'active' : ''}`}
          onClick={() => handleNavClick('about')}
        >
          About
        </div>
        <div 
          className={`nav-item ${activeNav === 'contact' ? 'active' : ''}`}
          onClick={() => handleNavClick('contact')}
        >
          Contact
        </div>
      </div>
    </div>
  );
}

export default Sidebar;