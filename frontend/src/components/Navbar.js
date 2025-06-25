import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav style={{padding:10, borderBottom:'1px solid #ccc', marginBottom:20, background:'#fff', boxShadow:'0 2px 8px rgba(80,80,180,0.08)', borderRadius:'0 0 18px 18px', display:'flex', alignItems:'center', gap:18, justifyContent:'center'}}>
      <Link to="/" style={{fontWeight:700, fontSize:'1.1rem', color:'#2575fc', display:'flex', alignItems:'center', gap:6}}>
        <span role="img" aria-label="ai">🤖</span> Student AI
      </Link>
      <Link to="/chat">Chat</Link>
      {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
      {user && <Link to="/profile" style={{display:'flex',alignItems:'center',gap:4}}><span role="img" aria-label="profile">👤</span>Profile</Link>}
      {!user && <><Link to="/login">Login</Link> <Link to="/register">Register</Link></>}
      {user && <button onClick={logout} style={{marginLeft:10}}>Logout</button>}
    </nav>
  );
}

export default Navbar; 