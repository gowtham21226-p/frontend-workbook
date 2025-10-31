import React from 'react';

const UserManagementPage = ({ users }) => (
  <div style={{padding:24}}>
    <h3>User Management</h3>
    <table>
      <thead><tr><th>Name</th><th>Role</th></tr></thead>
      <tbody>
        {users.map(u=> (
          <tr key={u.id}><td>{u.name}</td><td>{u.role}</td></tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default UserManagementPage;
