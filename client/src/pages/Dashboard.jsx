import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { CHAPTERS, WORLDS } from '../utils/chapters';

const XP_PER_LEVEL = 500;

function StatCard({ label, value, sub, color }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: color || 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{value}</div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function ChapterCard({ chapter, isUnlocked, isDone, onClick }) {
  const diffColor = { Beginner: 'var(--accent-teal)', Intermediate: 'var(--accent-amber)', Advanced: 'var(--accent-red)' }[chapter.difficulty];
  return (
    <motion.div whileHover={isUnlocked ? { y: -3, borderColor: chapter.color + '60' } : {}}
      onClick={isUnlocked ? onClick : undefined}
      style={{ background: 'var(--bg-card)', border: `1px solid ${isDone ? chapter.color + '50' : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)', padding: '1.25rem', cursor: isUnlocked ? 'pointer' : 'not-allowed',
        opacity: isUnlocked ? 1 : 0.45, position: 'relative', overflow: 'hidden', transition: 'var(--transition)' }}>
      {isDone && <div style={{ position: 'absolute', top: 10, right: 10, background: chapter.color + '20', color: chapter.color, fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99, letterSpacing: '0.04em' }}>DONE ✓</div>}
      {!isUnlocked && <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(10,10,15,0.6)', borderRadius: 'var(--radius-lg)', zIndex: 2, fontSize: 22 }}>🔒</div>}
      <div style={{ fontSize: 28, marginBottom: 10 }}>{chapter.icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, marginBottom: 4, color: 'var(--text-primary)' }}>{chapter.title}</div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>{chapter.subtitle}</div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: diffColor, background: diffColor + '18', padding: '2px 8px', borderRadius: 99 }}>{chapter.difficulty}</span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>+{chapter.xp} XP</span>
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeWorld, setActiveWorld] = useState(0);

  const done = user?.completedChapters || [];
  const xpInLevel = (user?.xp || 0) % XP_PER_LEVEL;
  const levelProgress = (xpInLevel / XP_PER_LEVEL) * 100;

  const world = WORLDS[activeWorld];
  const worldChapters = CHAPTERS.filter(c => world.chapters.includes(c.id));

  const isUnlocked = (chapterId) => {
    const idx = CHAPTERS.findIndex(c => c.id === chapterId);
    if (idx === 0) return true;
    return done.includes(CHAPTERS[idx - 1].id);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div className="noise-bg" />
      <div className="glow-orb" style={{ width: 500, height: 500, background: 'rgba(124,111,255,0.05)', top: 0, right: 0 }} />

      {/* Nav */}
      <nav style={{ borderBottom: '1px solid var(--border)', padding: '0 2rem', display: 'flex', alignItems: 'center', gap: 16, height: 60, position: 'relative', zIndex: 10 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, background: 'linear-gradient(135deg, #7c6fff, #00d9b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>⚔️ AlgoQuest</div>
        <div style={{ flex: 1 }} />
        <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate('/leaderboard')}>🏆 Leaderboard</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{user?.username}</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{user?.title}</div>
          </div>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent-teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
            {user?.username?.[0]?.toUpperCase()}
          </div>
        </div>
        <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={logout}>Sign out</button>
      </nav>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem', position: 'relative', zIndex: 1 }}>

        {/* Hero stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <h2 style={{ fontSize: 26, marginBottom: 4 }}>Welcome back, <span style={{ color: 'var(--primary)' }}>{user?.username}</span></h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{done.length}/{CHAPTERS.length} chapters complete</p>
              <div style={{ marginTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  <span>Level {user?.level || 1}</span>
                  <span>{xpInLevel}/{XP_PER_LEVEL} XP</span>
                </div>
                <div className="xp-bar-track"><div className="xp-bar-fill" style={{ width: levelProgress + '%' }} /></div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, minWidth: 360 }}>
              <StatCard label="XP" value={(user?.xp || 0).toLocaleString()} color="var(--primary)" />
              <StatCard label="Level" value={user?.level || 1} color="var(--accent-teal)" />
              <StatCard label="Streak" value={`${user?.streak || 0}🔥`} sub={`best: ${user?.longestStreak || 0}`} />
              <StatCard label="Badges" value={user?.badges?.length || 0} color="var(--accent-amber)" />
            </div>
          </div>

          {/* Badges strip */}
          {user?.badges?.length > 0 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {user.badges.map(b => (
                <div key={b.id} title={b.description} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '6px 12px', fontSize: 12, display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span>{b.icon}</span><span style={{ color: 'var(--text-secondary)' }}>{b.name}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* World tabs */}
        <div style={{ display: 'flex', gap: 10, marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {WORLDS.map((w, i) => (
            <button key={w.id} onClick={() => setActiveWorld(i)}
              style={{ padding: '8px 18px', borderRadius: 'var(--radius-md)', border: `1px solid ${activeWorld === i ? w.color + '80' : 'var(--border)'}`,
                background: activeWorld === i ? w.color + '15' : 'var(--bg-card)', color: activeWorld === i ? w.color : 'var(--text-secondary)',
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'var(--transition)' }}>
              {w.name}
            </button>
          ))}
        </div>

        {/* Chapter grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
          {worldChapters.map((ch, i) => (
            <motion.div key={ch.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <ChapterCard chapter={ch} isUnlocked={isUnlocked(ch.id)} isDone={done.includes(ch.id)}
                onClick={() => navigate(`/chapter/${ch.id}`)} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
