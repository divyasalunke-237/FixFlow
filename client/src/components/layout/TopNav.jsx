
import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const TopNav = () => {
  return (
    <header className="top-nav">
      <div className="search-container">
        <Search size={18} className="search-icon" />
        <input type="text" placeholder="Search issues, tickets..." />
      </div>

      <div className="top-nav-actions">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="badge-dot"></span>
        </button>

        <div className="user-profile">
          <div className="user-info">
            <p className="user-name">Admin User</p>
            <p className="user-role">Administrator</p>
          </div>

          <div className="avatar">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
