import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:5000/api/auth/profile', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setUser(res.data);
      setName(res.data.name);
      setEmail(res.data.email);
    });
  }, [token]);

  const handleEdit = async (e) => {
    e.preventDefault();
    // In a real app, send PATCH to backend
    setUser(u => ({ ...u, name, email }));
    setEdit(false);
    setMsg('Profile updated (demo only).');
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    // In a real app, send PATCH to backend
    setPassword('');
    setMsg('Password changed (demo only).');
  };

  const handleDelete = async () => {
    // In a real app, send DELETE to backend
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setMsg('Account deleted (demo only).');
    setTimeout(() => navigate('/register'), 1200);
  };

  if (!user) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container" style={{maxWidth:420}}>
      <h2>Profile</h2>
      {!edit ? (
        <div style={{marginBottom:18}}>
          <div style={{fontWeight:500,fontSize:'1.1rem',marginBottom:6}}>{user.name}</div>
          <div style={{color:'#2575fc',marginBottom:6}}>{user.email}</div>
          <div style={{background:'#2575fc',color:'#fff',borderRadius:4,padding:'2px 8px',display:'inline-block'}}>{user.role}</div>
          <div style={{marginTop:18}}>
            <button onClick={()=>setEdit(true)} style={{marginRight:10}}>Edit Profile</button>
            <button onClick={handleDelete} style={{background:'#f44336'}}>Delete Account</button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleEdit} style={{display:'flex',flexDirection:'column',gap:8,marginBottom:18}}>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" required />
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required />
          <button type="submit">Save</button>
          <button type="button" onClick={()=>setEdit(false)} style={{background:'#aaa',color:'#fff'}}>Cancel</button>
        </form>
      )}
      <form onSubmit={handlePassword} style={{display:'flex',flexDirection:'column',gap:8,marginBottom:18}}>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="New Password" />
        <button type="submit">Change Password</button>
      </form>
      {msg && <p style={{color:'#2575fc'}}>{msg}</p>}
    </div>
  );
}

export default Profile; 