import React from 'react';

const NavigationBar = ({ isAdmin, onNavigate, onLogout }) => (
  <nav>
    <div>
      <button onClick={()=>onNavigate('dashboard')}>Dashboard</button>
      <button onClick={()=>onNavigate('resources')}>Resources</button>
      {isAdmin && <button onClick={()=>onNavigate('upload')}>Upload</button>}
      {isAdmin && <button onClick={()=>onNavigate('users')}>Users</button>}
    </div>
    <button onClick={onLogout}>Logout</button>
  </nav>
);

export default NavigationBar;
