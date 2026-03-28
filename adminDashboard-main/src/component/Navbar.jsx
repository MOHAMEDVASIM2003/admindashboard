import React from 'react';
import { FaSearch, FaChevronDown } from 'react-icons/fa';
import '../Styles/Header.css';
import adpic from '../Assets/adpic.jpg';

const Navbar = ({ toggleSidebar, sidebarOpen }) => {
  return (
    <div className="header">
      <div className="firsthead">
        <p className="hmicon" onClick={toggleSidebar} style={{ cursor: 'pointer', userSelect: 'none', fontSize: '22px', transition: 'transform 0.3s ease', transform: sidebarOpen ? 'rotate(0deg)' : 'rotate(90deg)' }}>☰</p>
        <div className="search-bar">
          <FaSearch className="srch-icon" />
          <input type="text" placeholder="Search" className="inp-search" />
        </div>
      </div>
      <div className="profile-section">
        <div className="alladmin">
          <img className="picdet" src={adpic} alt="Admin" />
          <div className="textdet">
            <span className="admin-text1">Moni Roy</span>
            <span className="admin-text2">Admin</span>
          </div>
          <FaChevronDown className="downarr" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;