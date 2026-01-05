'use client';

import { useState } from 'react';
import '../styles/topnavbar.scss';

export default function TopNavbar({ onMenuToggle }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="top-navbar">
      <div className="navbar-left">
        <button className="hamburger mobile-only" onClick={onMenuToggle} aria-label="Open menu">
          ☰
        </button>
        <h1 className="page-title">Dashboard</h1>
      </div>

      <div className="navbar-right">
        {/* Search - icon on mobile, full input on desktop */}
        <div className={`search-container ${searchOpen ? 'open' : ''}`}>
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setSearchOpen(true)} // Keep open on desktop
          />
          <button className="search-icon mobile-only" onClick={() => setSearchOpen(!searchOpen)}>
            🔍
          </button>
        </div>

        {/* Notification */}
        <button className="notification-btn" aria-label="Notifications">
          🔔
          <span className="badge">3</span>
        </button>

        {/* User Profile */}
        <div className="user-profile">
          <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Selen Swift" className="avatar" />
          <div className="user-info">
            <div className="user-name">Selen Swift</div>
            <div className="user-title">Manager</div>
          </div>
        </div>
      </div>
    </header>
  );
}