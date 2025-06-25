import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Chat from './pages/Chat';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <div style={{position:'fixed',right:18,bottom:12,zIndex:1000,background:'#fff',color:'#2575fc',padding:'6px 18px',borderRadius:12,boxShadow:'0 2px 8px #2575fc22',fontWeight:500,fontSize:'1rem',opacity:0.92}}>
        developed by Prince Raj
      </div>
    </>
  );
}

export default App; 