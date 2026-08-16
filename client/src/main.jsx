import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const API = 'http://localhost:5000/api';

const fallbackProfile = {
  name: 'Vaibhav Rathod',
  role: 'B.Tech IT Student • Aspiring Software Engineer',
  bio: 'I build practical software projects and love learning Java, DSA, full-stack development and data technologies.',
  location: 'Maharashtra, India',
  email: 'your-email@example.com',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/'
};

const fallbackProjects = [
  { id: 1, title: 'Mess Food Management', category: 'Android', description: 'Hostel mess management app with menu, attendance, feedback and admin features.', tech: ['Android', 'Jetpack Compose', 'Kotlin'], link: '#' },
  { id: 2, title: 'Alert System', category: 'Full Stack', description: 'Web-based alert and notification system designed for practical real-time use.', tech: ['Python', 'Flask', 'HTML', 'CSS'], link: '#' },
  { id: 3, title: 'Personal Portfolio', category: 'Web', description: 'Responsive portfolio website showcasing projects, skills and contact information.', tech: ['React', 'CSS', 'Node.js'], link: '#' },
  { id: 4, title: 'IoT Air Quality Dashboard', category: 'IoT', description: 'Dashboard concept for monitoring air-quality readings and presenting useful insights.', tech: ['IoT', 'Python', 'Dashboard'], link: '#' },
  { id: 5, title: 'Placement Preparation Portal', category: 'Full Stack', description: 'Portal idea for placement preparation, resources, practice and progress tracking.', tech: ['React', 'Node.js', 'MongoDB'], link: '#' },
  { id: 6, title: 'Smart Parcel Locker', category: 'IoT', description: 'Smart locker concept combining software and hardware for secure parcel collection.', tech: ['IoT', 'Java', 'Hardware'], link: '#' }
];

const fallbackSkills = ['Java', 'Python', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'SQL', 'Git & GitHub', 'DSA', 'Android / Jetpack Compose', 'HTML & CSS'];

function Icon({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.7-1.6 6.7-7A5.4 5.4 0 0 0 19.2 4c.1-.3.4-1.5-.1-3 0 0-1.2-.4-4 1.5a13.5 13.5 0 0 0-7.2 0C5.1.6 3.9 1 3.9 1c-.5 1.5-.2 2.7-.1 3A5.4 5.4 0 0 0 2.3 7.5c0 5.4 3.4 6.6 6.7 7A4.8 4.8 0 0 0 8 18v4"/><path d="M9 18c-4.5 2-5-2-7-2"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    external: <><path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></>,
    code: <><path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m14 5-4 14"/></>,
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    moon: <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.6 6.6 0 0 0 21 12.8Z"/>
  };
  return <svg {...common}>{paths[name]}</svg>;
}

async function getJson(url, fallback) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Request failed');
    return await response.json();
  } catch {
    return fallback;
  }
}

function App() {
  const [profile, setProfile] = useState(fallbackProfile);
  const [projects, setProjects] = useState(fallbackProjects);
  const [skills, setSkills] = useState(fallbackSkills);
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    getJson(`${API}/profile`, fallbackProfile).then(setProfile);
    getJson(`${API}/projects`, fallbackProjects).then(setProjects);
    getJson(`${API}/skills`, fallbackSkills).then(setSkills);
  }, []);

  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const shown = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  const submit = async (event) => {
    event.preventDefault();
    setStatus('Sending...');
    try {
      const response = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      setStatus(data.message || 'Message sent.');
      if (response.ok) setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('Backend is not running. Start the project with npm run dev.');
    }
  };

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <nav>
        <div className="logo">VR<span>.</span></div>
        <div className="navlinks">
          <a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
          <button className="themeBtn" aria-label="Toggle theme" onClick={() => setDark(v => !v)}><Icon name={dark ? 'sun' : 'moon'} size={19} /></button>
        </div>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="heroText">
            <p className="eyebrow">HELLO, I'M</p>
            <h1>{profile.name}</h1>
            <h2>{profile.role}</h2>
            <p className="lead">{profile.bio}</p>
            <div className="actions"><a className="btn primary" href="#projects">View Projects <Icon name="arrow" size={18} /></a><a className="btn ghost" href="#contact">Contact Me <Icon name="mail" size={18} /></a></div>
            <div className="social">
              <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" /></a>
              <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /></a>
              <a aria-label="Email" href={`mailto:${profile.email}`}><Icon name="mail" /></a>
            </div>
          </div>
          <div className="photoWrap"><div className="glow"/><img src="/vaibhav-profile.png" alt="Vaibhav profile"/><div className="badge">Building • Learning • Growing</div></div>
        </section>

        <section id="about" className="section"><div className="sectionHead"><span>01</span><h3>About Me</h3></div><div className="aboutGrid"><div><h4>Turning ideas into working software.</h4><p>I am a B.Tech Information Technology student focused on software engineering, Java, DSA and full-stack development. I enjoy building useful projects, solving problems and continuously improving my technical and communication skills.</p><p>My goal is to become a strong software engineer who can work across frontend, backend and databases.</p></div><div className="stats"><div><b>IT</b><span>Branch</span></div><div><b>3rd</b><span>Year</span></div><div><b>Java</b><span>DSA Focus</span></div><div><b>Full</b><span>Stack</span></div></div></div></section>

        <section id="projects" className="section"><div className="sectionHead"><span>02</span><h3>Featured Projects</h3></div><div className="filters">{categories.map(c => <button className={filter === c ? 'active' : ''} onClick={() => setFilter(c)} key={c}>{c}</button>)}</div><div className="projectGrid">{shown.map(p => <article className="card" key={p.id}><div className="cardTop"><Icon name="code"/><span>{p.category}</span></div><h4>{p.title}</h4><p>{p.description}</p><div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div><a href={p.link} className="projectLink">View project <Icon name="external" size={16}/></a></article>)}</div></section>

        <section id="skills" className="section"><div className="sectionHead"><span>03</span><h3>Skills & Tools</h3></div><div className="skillGrid">{skills.map((s, i) => <div className="skill" key={s}><span>{String(i + 1).padStart(2, '0')}</span><b>{s}</b></div>)}</div></section>

        <section id="contact" className="section contact"><div className="sectionHead"><span>04</span><h3>Let's Connect</h3></div><div className="contactGrid"><div><h4>Have a project or opportunity?</h4><p>Send me a message. The form is connected to the Express backend and stores submissions locally.</p><p className="contactLine"><Icon name="map"/> {profile.location}</p><p className="contactLine"><Icon name="mail"/> {profile.email}</p></div><form onSubmit={submit}><input required placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}/><input required type="email" placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}/><textarea required rows="6" placeholder="Your message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}/><button className="btn primary" type="submit">Send Message <Icon name="send" size={18}/></button>{status && <small>{status}</small>}</form></div></section>
      </main>
      <footer><span>© 2026 Vaibhav Rathod</span><span>Designed & built with React + Express</span></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
