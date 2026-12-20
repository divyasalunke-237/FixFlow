
import React, { useState } from 'react';
import { User, Bell, Shield, Save } from 'lucide-react';

const Settings = () => {
  const [name, setName] = useState('Divya');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [message, setMessage] = useState('');

  const handleSave = (e) => {
    e.preventDefault();

    setMessage('Settings updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your application preferences.</p>
        </div>
      </div>

      <div className="section-card settings-card">
        <form onSubmit={handleSave}>
          <div className="settings-section">
            <User size={22} />
            <div>
              <h3>Profile Settings</h3>
              <p>Manage your profile information.</p>

              <label>Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />

              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
          </div>

          <hr />

          <div className="settings-section">
            <Bell size={22} />
            <div>
              <h3>Notifications</h3>
              <p>Manage notification preferences.</p>

              <label>
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                />
                Enable notifications preference
              </label>
            </div>
          </div>

          <hr />

          <div className="settings-section">
            <Shield size={22} />
            <div>
              <h3>Security</h3>
              <p>
                Account authentication and password management
                are not currently implemented.
              </p>
            </div>
          </div>

          <button type="submit" className="primary-btn">
            <Save size={16} /> Save Preferences
          </button>

          {message && <p>{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default Settings;
