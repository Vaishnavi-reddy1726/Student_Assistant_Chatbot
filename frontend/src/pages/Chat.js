import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const SUGGESTED_QUESTIONS = [
  'When are exams?',
  'How to apply for leave?',
  'Show my course schedule',
  'Who is my faculty advisor?',
  'What are the fee deadlines?'
];

function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(5);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [listening, setListening] = useState(false);
  const chatEndRef = useRef(null);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) {
      axios.get('http://localhost:5000/api/chat/history', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setMessages(res.data));
    }
  }, [token]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e, msgOverride) => {
    if (e) e.preventDefault();
    const msg = msgOverride || input;
    if (!msg.trim()) return;
    setMessages([...messages, { message: msg, sender: 'user' }]);
    setInput('');
    try {
      const res = await axios.post('http://localhost:5000/api/chat', { message: msg }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(msgs => [...msgs, { message: res.data.answer, sender: 'bot' }]);
    } catch {
      setMessages(msgs => [...msgs, { message: 'Error: Could not get response.', sender: 'bot' }]);
    }
  };

  // Voice input stub
  const handleVoice = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      setInput('Voice input is a future feature!');
    }, 1500);
  };

  const submitFeedback = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/chat/feedback', { message: feedback, rating }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFeedbackMsg('Thank you for your feedback!');
      setFeedback('');
      setRating(5);
    } catch {
      setFeedbackMsg('Error submitting feedback.');
    }
  };

  if (!token) return <div className="container"><p>Please login to use the chatbot.</p></div>;

  // Fallback to human support if bot can't answer
  const lastBotMsg = messages.filter(m => m.sender === 'bot').slice(-1)[0]?.message || '';
  const showFallback = lastBotMsg.includes("don't know") || lastBotMsg.includes('Error');

  return (
    <div className="container">
      <h2>Student Assistant Chatbot</h2>
      <div style={{display:'flex',gap:8,marginBottom:10,flexWrap:'wrap'}}>
        {SUGGESTED_QUESTIONS.map(q => (
          <button key={q} style={{background:'#e3e8f0',color:'#2575fc',fontWeight:500}} onClick={()=>sendMessage(null, q)}>{q}</button>
        ))}
        <button onClick={handleVoice} style={{background:'#fffbe7',color:'#f39c12',fontWeight:500}}>{listening ? '🎤 Listening...' : '🎤 Voice Input'}</button>
      </div>
      <div className="chat-box" style={{display:'flex',flexDirection:'column'}}>
        {messages.map((msg, i) => (
          <div key={i} className={`chat-bubble ${msg.sender}`}>{msg.message}</div>
        ))}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={sendMessage} style={{marginTop:10,display:'flex',gap:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type your message..." style={{flex:1}} />
        <button type="submit">Send</button>
      </form>
      {showFallback && (
        <div style={{marginTop:10,background:'#fffbe7',padding:10,borderRadius:8,color:'#f39c12',fontWeight:500}}>
          <span>Need more help? <a href="mailto:admin@university.edu" style={{color:'#2575fc'}}>Contact Admin</a></span>
        </div>
      )}
      <hr />
      <h3>Feedback</h3>
      <form onSubmit={submitFeedback}>
        <textarea value={feedback} onChange={e=>setFeedback(e.target.value)} placeholder="Your feedback..." required />
        <br />
        <label>Rating: </label>
        <select value={rating} onChange={e=>setRating(Number(e.target.value))}>
          {[5,4,3,2,1].map(r=><option key={r} value={r}>{r}</option>)}
        </select>
        <button type="submit">Submit Feedback</button>
      </form>
      {feedbackMsg && <p>{feedbackMsg}</p>}
    </div>
  );
}

export default Chat; 