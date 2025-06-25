import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import aiHero from '../assets/ai-hero.jpg';

const FEATURES = [
  { icon: '🔍', title: '24x7 Query Support', desc: 'Get answers anytime, anywhere.' },
  { icon: '🧠', title: 'AI-Powered NLP Chat', desc: 'Smart, context-aware responses.' },
  { icon: '🧑‍🎓', title: 'Student-Friendly UI', desc: 'Simple, intuitive, and fast.' },
  { icon: '📈', title: 'Admin Analytics Panel', desc: 'Monitor usage and trends.' },
  { icon: '🔐', title: 'Secure Login', desc: 'Your data is always protected.' },
  { icon: '🌎', title: 'Multilingual Support', desc: 'Talk in your preferred language.' },
];

const BENEFITS = [
  { icon: '✅', text: 'Reduce admin load' },
  { icon: '⚡', text: 'Instant answers to student queries' },
  { icon: '📂', text: 'Easy-to-update FAQ base' },
  { icon: '🌐', text: 'Works on mobile, desktop, 24x7' },
];

const TESTIMONIALS = [
  { icon: '💬', text: '“Saved me so much time!” – A Student' },
  { icon: '💬', text: '“Easy to maintain and monitor.” – Admin Staff' },
];

const TYPING_TEXTS = [
  'Your Personal AI Campus Assistant',
  'Ask anything about your classes, exams, results, and more – instantly.'
];

function useTypingEffect(texts, speed = 40, pause = 1200) {
  const [display, setDisplay] = useState('');
  const [idx, setIdx] = useState(0);
  const [subIdx, setSubIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (idx >= texts.length) return;
    if (!deleting && subIdx === texts[idx].length) {
      setTimeout(() => setDeleting(true), pause);
      return;
    }
    if (deleting && subIdx === 0) {
      setDeleting(false);
      setIdx(i => (i + 1) % texts.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIdx(s => s + (deleting ? -1 : 1));
      setDisplay(texts[idx].slice(0, subIdx + (deleting ? -1 : 1)));
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [subIdx, deleting, idx, texts, speed, pause]);

  useEffect(() => {
    setSubIdx(0);
    setDisplay('');
    setDeleting(false);
  }, [idx, texts]);

  return display;
}

function Home() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [lang, setLang] = useState('en');
  const navigate = useNavigate();
  const typing = useTypingEffect(TYPING_TEXTS, 36, 1200);

  const toggleDark = () => {
    setDark(d => {
      localStorage.setItem('theme', !d ? 'dark' : 'light');
      document.body.className = !d ? 'dark' : '';
      return !d;
    });
  };

  const handleLang = (e) => {
    setLang(e.target.value);
  };

  useEffect(() => {
    if (dark) document.body.className = 'dark';
    else document.body.className = '';
  }, [dark]);

  return (
    <>
      {/* Custom Navbar for landing page */}
      <nav style={{padding:'18px 0',background:'#fff',boxShadow:'0 2px 8px #2575fc22',display:'flex',alignItems:'center',justifyContent:'center',gap:32,fontWeight:500,fontSize:'1.08rem',borderRadius:'0 0 18px 18px'}}>
        <div style={{display:'flex',alignItems:'center',gap:8,fontWeight:700,fontSize:'1.2rem',color:'#2575fc'}}>
          <img src={aiHero} alt="Logo" style={{width:38,height:38,borderRadius:'50%',objectFit:'cover',boxShadow:'0 1px 6px #2575fc33'}} />
          AI Student
        </div>
        <Link to="/" style={{color:'#2575fc',textDecoration:'none'}}>Home</Link>
        <a href="#features" style={{color:'#2575fc',textDecoration:'none'}}>Features</a>
        <Link to="/chat" style={{color:'#2575fc',textDecoration:'none'}}>Chatbot</Link>
        <Link to="/admin" style={{color:'#2575fc',textDecoration:'none'}}>Admin Login</Link>
        <a href="#contact" style={{color:'#2575fc',textDecoration:'none'}}>Contact</a>
      </nav>

      {/* Hero Section */}
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',marginTop:36,marginBottom:32}}>
        <div style={{position:'relative',marginBottom:18}}>
          <img src={aiHero} alt="AI Assistant" style={{width:120,height:120,borderRadius:'50%',boxShadow:'0 4px 24px #2575fc33',objectFit:'cover',border:'4px solid #fff'}} />
          <span style={{position:'absolute',bottom:8,right:-8,fontSize:'2.2rem'}}>🤖</span>
        </div>
        <div style={{fontSize:'2.1rem',fontWeight:700,marginBottom:8,letterSpacing:'-1px',color:'#2d3a4a',minHeight:48}}>
          {typing}<span style={{borderRight:'2px solid #2575fc',marginLeft:2,animation:'blink 1s steps(1) infinite'}}></span>
        </div>
        <div style={{fontSize:'1.15rem',color:'#444',marginBottom:18}}>Ask anything about your classes, exams, results, and more – instantly.</div>
        <div style={{display:'flex',gap:16,marginBottom:8}}>
          <button onClick={()=>navigate('/chat')} style={{fontWeight:600,fontSize:'1.08rem'}}>Start Chatting Now</button>
          <a href="#demo" style={{textDecoration:'none'}}><button style={{background:'#e3e8f0',color:'#2575fc',fontWeight:600}}>Watch Demo</button></a>
        </div>
      </div>

      {/* Feature Highlights */}
      <div id="features" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:22,maxWidth:900,margin:'0 auto 36px auto'}}>
        {FEATURES.map(f => (
          <div key={f.title} style={{background:'#fff',borderRadius:14,padding:'22px 18px',boxShadow:'0 2px 12px #2575fc11',display:'flex',flexDirection:'column',alignItems:'center',gap:8}}>
            <span style={{fontSize:'2.1rem'}}>{f.icon}</span>
            <div style={{fontWeight:600,fontSize:'1.08rem',color:'#2575fc'}}>{f.title}</div>
            <div style={{color:'#444',fontSize:'1rem',textAlign:'center'}}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Live Chat Preview */}
      <div id="demo" style={{display:'flex',flexDirection:'column',alignItems:'center',margin:'0 auto 36px auto',maxWidth:420}}>
        <div style={{background:'#fff',borderRadius:16,boxShadow:'0 2px 12px #2575fc22',padding:'18px 16px',width:'100%'}}>
          <div style={{fontWeight:600,marginBottom:8,color:'#2575fc'}}>Live Chat Preview</div>
          <div style={{background:'#f7f9fa',borderRadius:10,padding:'12px',marginBottom:8}}>
            <div style={{marginBottom:6}}><span style={{background:'#2575fc',color:'#fff',borderRadius:12,padding:'2px 10px',marginRight:6}}>You</span> When are my exams?</div>
            <div><span style={{background:'#e3e8f0',color:'#2575fc',borderRadius:12,padding:'2px 10px',marginRight:6}}>🤖 Bot</span> Your semester exams start from 15th May. Good luck!</div>
          </div>
        </div>
      </div>

      {/* Why Choose Us – Benefits */}
      <div style={{maxWidth:700,margin:'0 auto 36px auto',background:'#fff',borderRadius:14,boxShadow:'0 2px 12px #2575fc11',padding:'22px 18px'}}>
        <div style={{fontWeight:600,fontSize:'1.15rem',color:'#2575fc',marginBottom:10}}>Why Choose Us?</div>
        <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexWrap:'wrap',gap:18}}>
          {BENEFITS.map(b => (
            <li key={b.text} style={{fontSize:'1.08rem',color:'#444',display:'flex',alignItems:'center',gap:8}}><span style={{fontSize:'1.3rem'}}>{b.icon}</span>{b.text}</li>
          ))}
        </ul>
      </div>

      {/* Testimonials */}
      <div style={{maxWidth:700,margin:'0 auto 36px auto',background:'#fff',borderRadius:14,boxShadow:'0 2px 12px #2575fc11',padding:'22px 18px'}}>
        <div style={{fontWeight:600,fontSize:'1.15rem',color:'#2575fc',marginBottom:10}}>What Our Users Say</div>
        <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexWrap:'wrap',gap:18}}>
          {TESTIMONIALS.map(t => (
            <li key={t.text} style={{fontSize:'1.08rem',color:'#444',display:'flex',alignItems:'center',gap:8}}><span style={{fontSize:'1.3rem'}}>{t.icon}</span>{t.text}</li>
          ))}
        </ul>
      </div>

      {/* Admin Panel CTA */}
      <div style={{maxWidth:700,margin:'0 auto 36px auto',background:'#fff',borderRadius:14,boxShadow:'0 2px 12px #2575fc11',padding:'22px 18px',textAlign:'center'}}>
        <div style={{fontWeight:600,fontSize:'1.15rem',color:'#2575fc',marginBottom:10}}><span role="img" aria-label="admin">🛠️</span> Are you an admin?</div>
        <Link to="/admin"><button style={{fontWeight:600,fontSize:'1.08rem'}}>Login to Dashboard</button></Link>
      </div>

      {/* Contact Section (footer) */}
      <div id="contact" style={{textAlign:'center',margin:'36px 0 0 0',color:'#2575fc',fontWeight:500}}>
        Contact: <a href="mailto:prince.raj@email.com" style={{color:'#2575fc'}}>prince.raj@email.com</a>
      </div>
    </>
  );
}

export default Home; 