import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [faqs, setFaqs] = useState([]);
  const [users, setUsers] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState('');

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user?.role !== 'admin') return;
    axios.get('http://localhost:5000/api/admin/faqs', { headers: { Authorization: `Bearer ${token}` } }).then(res => setFaqs(res.data));
    axios.get('http://localhost:5000/api/admin/users', { headers: { Authorization: `Bearer ${token}` } }).then(res => setUsers(res.data));
    axios.get('http://localhost:5000/api/admin/feedback', { headers: { Authorization: `Bearer ${token}` } }).then(res => setFeedbacks(res.data));
  }, [token, user]);

  const addOrEditFaq = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/admin/faqs/${editId}`, { question, answer }, { headers: { Authorization: `Bearer ${token}` } });
        setMsg('FAQ updated.');
      } else {
        await axios.post('http://localhost:5000/api/admin/faqs', { question, answer }, { headers: { Authorization: `Bearer ${token}` } });
        setMsg('FAQ added.');
      }
      setQuestion(''); setAnswer(''); setEditId(null);
      const res = await axios.get('http://localhost:5000/api/admin/faqs', { headers: { Authorization: `Bearer ${token}` } });
      setFaqs(res.data);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error saving FAQ.');
    }
  };

  const editFaq = (faq) => {
    setEditId(faq._id);
    setQuestion(faq.question);
    setAnswer(faq.answer);
  };

  const deleteFaq = async (id) => {
    setMsg('');
    try {
      await axios.delete(`http://localhost:5000/api/admin/faqs/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setMsg('FAQ deleted.');
      setFaqs(faqs.filter(f => f._id !== id));
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error deleting FAQ.');
    }
  };

  if (user?.role !== 'admin') return <div className="container"><p>Admin access required.</p></div>;

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <h3>Manage FAQs</h3>
      <form onSubmit={addOrEditFaq} style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center',marginBottom:12}}>
        <input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Question" required style={{flex:2,minWidth:120}} />
        <input value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Answer" required style={{flex:2,minWidth:120}} />
        <button type="submit" style={{flex:1,minWidth:90}}>{editId ? 'Update' : 'Add'} FAQ</button>
        {editId && <button type="button" onClick={()=>{setEditId(null);setQuestion('');setAnswer('');}} style={{background:'#aaa',color:'#fff',flex:1,minWidth:90}}>Cancel</button>}
      </form>
      <div style={{display:'flex',flexDirection:'column',gap:10,marginBottom:24}}>
        {faqs.map(faq => (
          <div key={faq._id} style={{background:'#f7f9fa',borderRadius:10,padding:'12px 16px',boxShadow:'0 1px 4px rgba(80,80,180,0.06)',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div>
              <b>Q:</b> {faq.question}<br/><b>A:</b> {faq.answer}
            </div>
            <div>
              <button onClick={()=>editFaq(faq)} style={{marginRight:8}}>Edit</button>
              <button onClick={()=>deleteFaq(faq._id)} style={{background:'#f44336'}}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <h3>Users</h3>
      <div style={{display:'flex',flexDirection:'column',gap:8,marginBottom:24}}>
        {users.map(u => (
          <div key={u._id} style={{background:'#e3e8f0',borderRadius:8,padding:'10px 14px',display:'flex',alignItems:'center',gap:10}}>
            <span style={{fontWeight:500}}>{u.name}</span> <span style={{color:'#2575fc'}}>{u.email}</span> <span style={{background:'#2575fc',color:'#fff',borderRadius:4,padding:'2px 8px',fontSize:'0.95em'}}>{u.role}</span>
          </div>
        ))}
      </div>
      <h3>Feedback</h3>
      <div style={{display:'flex',flexDirection:'column',gap:8}}>
        {feedbacks.map(f => (
          <div key={f._id} style={{background:'#fffbe7',borderRadius:8,padding:'10px 14px',boxShadow:'0 1px 4px rgba(80,80,180,0.04)'}}>
            <b>{f.user?.name}</b> <span style={{color:'#f39c12'}}>({f.rating}/5)</span>: {f.message}
          </div>
        ))}
      </div>
      {msg && <p style={{color:'#2575fc',marginTop:12}}>{msg}</p>}
    </div>
  );
}

export default AdminDashboard; 