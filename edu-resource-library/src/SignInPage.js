import React, { useState } from 'react';

const SignInPage = ({ onRegister, onSignIn, onSuccess }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = (e) => {
    e.preventDefault();
    if (!name || !password) {
      setError('Please enter username and password');
      return;
    }
    if (onSignIn({ name, password })) {
      setError('');
      onSuccess();
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="signin-container">
      <form onSubmit={handleSignIn}>
        <h2>Sign In</h2>
        <label>Username</label>
        <input value={name} onChange={e=>setName(e.target.value)} />
        <label>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        {error && <div className="error">{error}</div>}
        <button type="submit">Sign In</button>
        <div>
          <button type="button" className="linkBtn" onClick={onRegister}>Register</button>
        </div>
      </form>
    </div>
  );
};

export default SignInPage;
