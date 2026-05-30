import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/login' : '/api/register';
    
    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();

      if (res.ok) {
        if (isLogin) {
          login(data.access_token);
          navigate('/dashboard');
        } else {
          alert('Registration complete! Switching to log in.');
          setIsLogin(true);
        }
      } else {
        alert(data.msg || 'Authentication failed');
      }
    } catch (err) {
      alert('Cannot connect to backend server.');
    }
  };

  return (
    <div className="auth-card">
      <h2>{isLogin ? 'Instructor Login' : 'Register Account'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required className="form-control" />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="form-control" />
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>{isLogin ? 'Login' : 'Register'}</button>
      </form>
      <button onClick={() => setIsLogin(!isLogin)} style={{ background: 'none', border: 'none', color: '#D53F8C', marginTop: '1.25rem', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}>
        {isLogin ? 'Need an account? Register here' : 'Already have an account? Login here'}
      </button>
    </div>
  );
}
