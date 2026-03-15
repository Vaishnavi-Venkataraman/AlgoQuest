import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const TABS = [
  { key: 'xp', label: '⭐ XP', field: 'xp', fmt: v => v?.toLocaleString() },
  { key: 'streak', label: '🔥 Streak', field: 'streak', fmt: v => `${v}d` },
  { key: 'chapters', label: '📚 Chapters', field: 'chapterCount', fmt: v => `${v} done` },
];

const RANK_COLORS = ['#FFD700', '#C0C0C0', '#CD7F32'];
const RANK_LABELS = ['🥇', '🥈', '🥉'];

export default function Leaderboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('xp');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get(`/api/leaderboard?type=${tab}`)
      .then(r => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [tab]);

  const currentTab = TABS.find(t => t.key === tab);

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div className="noise-bg" />
      <div className="glow-orb" style={{ width: 600, height: 600, background: 'rgba(255,179,71,0.05)', top: '-200px', right: '-200px' }} />

      <nav style={{ borderBottom: '1px solid var(--border)', padding: '0 2rem', display: 'flex', alignItems: 'center', gap: 16, height: 56, position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 20 }}>
        <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate('/dashboard')}>← Dashboard</button>
        <div style={{ flex: 1 }} />
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, background: 'linear-gradient(135deg, #7c6fff, #00d9b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>⚔️ AlgoQuest</div>
        <div style={{ flex: 1 }} />
      </nav>

      <div style={{ maxWidth: 700, margin: '0 auto', padding: '2.5rem 1.5rem', position: 'relative', zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontSize: 30, marginBottom: 6, textAlign: 'center' }}>🏆 Leaderboard</h1>
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: 14, marginBottom: '2rem' }}>Top heroes across the realm</p>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: '2rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', padding: 4 }}>
            {TABS.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                style={{ flex: 1, padding: '9px 0', borderRadius: 10, border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600, transition: 'var(--transition)',
                  background: tab === t.key ? 'var(--bg-card)' : 'transparent',
                  color: tab === t.key ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                {t.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}><div className="loading-spinner" style={{ margin: '0 auto' }} /></div>
          ) : (
            <>
              {/* My rank banner */}
              {data?.myRank > 0 && (
                <div style={{ background: 'rgba(124,111,255,0.1)', border: '1px solid rgba(124,111,255,0.3)', borderRadius: 'var(--radius-md)', padding: '10px 16px', marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Your rank</span>
                  <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 16 }}>#{data.myRank} of {data.total}</span>
                </div>
              )}

              {/* Top 3 podium */}
              {data?.users?.slice(0, 3).length > 0 && (
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: '1.5rem', alignItems: 'flex-end' }}>
                  {[data.users[1], data.users[0], data.users[2]].filter(Boolean).map((u, i) => {
                    const rank = i === 0 ? 2 : i === 1 ? 1 : 3;
                    const heights = [110, 130, 95];
                    return (
                      <motion.div key={u._id || u.username} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        style={{ flex: 1, background: 'var(--bg-card)', border: `1px solid ${RANK_COLORS[rank-1]}40`, borderRadius: 'var(--radius-lg)', padding: '1rem', textAlign: 'center', height: heights[i] + 'px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ fontSize: 20, marginBottom: 4 }}>{RANK_LABELS[rank-1]}</div>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: `linear-gradient(135deg, ${RANK_COLORS[rank-1]}, #7c6fff)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, marginBottom: 6 }}>
                          {u.username?.[0]?.toUpperCase()}
                        </div>
                        <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>{u.username}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{currentTab.fmt(u[currentTab.field])}</div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* Full list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {data?.users?.map((u, i) => {
                  const isMe = u._id?.toString() === user?.id || u.username === user?.username;
                  return (
                    <motion.div key={u._id || u.username} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                      style={{ background: isMe ? 'rgba(124,111,255,0.08)' : 'var(--bg-card)', border: `1px solid ${isMe ? 'rgba(124,111,255,0.3)' : 'var(--border)'}`, borderRadius: 'var(--radius-md)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 28, textAlign: 'center', fontWeight: 700, fontSize: 13, color: i < 3 ? RANK_COLORS[i] : 'var(--text-muted)' }}>
                        {i < 3 ? RANK_LABELS[i] : `#${i+1}`}
                      </div>
                      <div style={{ width: 34, height: 34, borderRadius: '50%', background: isMe ? 'linear-gradient(135deg, var(--primary), var(--accent-teal))' : 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                        {u.username?.[0]?.toUpperCase()}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: isMe ? 'var(--primary)' : 'var(--text-primary)' }}>{u.username} {isMe && <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-muted)' }}>(you)</span>}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Level {u.level} · {u.title}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        {u.badges?.slice(0, 3).map(b => <span key={b.id} title={b.name} style={{ fontSize: 14 }}>{b.icon}</span>)}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)', minWidth: 60, textAlign: 'right' }}>
                        {currentTab.fmt(u[currentTab.field])}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
