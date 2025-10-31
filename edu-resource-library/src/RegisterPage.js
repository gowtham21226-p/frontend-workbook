import React, { useState } from 'react';

const RegisterPage = ({ onSignIn, onRegister, onSuccess }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student');
  const [error, setError] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name || !password || !role) {
      setError('Please fill out all fields');
      return;
    }
    if (onRegister({ name, password, role })) {
      setError('');
      onSuccess();
    } else {
      setError('Username already exists');
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleRegister}>
        <h2>Register</h2>
        <label>Username</label>
        <input value={name} onChange={e=>setName(e.target.value)} />
        <label>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <label>Role</label>
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option>Student</option>
          <option>Educator</option>
          <option>Admin</option>
        </select>
        {error && <div className="error">{error}</div>}
        <button type="submit">Register</button>
        <div>
          <button type="button" className="linkBtn" onClick={onSignIn}>Sign in</button>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
