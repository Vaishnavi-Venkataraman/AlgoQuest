import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import Confetti from 'react-confetti';
import { useAuth } from '../context/AuthContext';
import { CHAPTERS } from '../utils/chapters';

export default function ChapterPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const chapter = CHAPTERS.find(c => c.id === id);

  const [phase, setPhase] = useState('intro'); // intro | question | result | complete
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [newBadges, setNewBadges] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [xpGained, setXpGained] = useState(0);

  useEffect(() => { window.scrollTo(0, 0); }, [qIdx]);

  if (!chapter) return <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Chapter not found</div>;

  const q = chapter.questions[qIdx];
  const isLast = qIdx === chapter.questions.length - 1;

  const handleAnswer = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.answer) setCorrect(c => c + 1);
  };

  const handleNext = async () => {
    if (isLast) {
      // Submit to backend
      try {
        const { data } = await axios.post('/api/progress/complete', {
          chapterId: chapter.id,
          xpEarned: chapter.xp,
          questionsAnswered: chapter.questions.length,
          correctAnswers: correct + (selected === q.answer ? 1 : 0)
        });
        updateUser(data);
        setXpGained(chapter.xp);
        setNewBadges(data.newBadges || []);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
        setPhase('complete');
      } catch (err) {
        console.error(err);
        setPhase('complete');
      }
    } else {
      setQIdx(q => q + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const progress = ((qIdx + (answered ? 1 : 0)) / chapter.questions.length) * 100;

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div className="noise-bg" />
      {showConfetti && <Confetti recycle={false} numberOfPieces={300} colors={['#7c6fff','#00d9b8','#ffb347','#ff6b9d']} />}

      {/* Top bar */}
      <div style={{ borderBottom: '1px solid var(--border)', padding: '0 2rem', display: 'flex', alignItems: 'center', gap: 16, height: 56, position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 20 }}>
        <button className="btn btn-ghost" style={{ fontSize: 13, padding: '6px 12px' }} onClick={() => navigate('/dashboard')}>← Back</button>
        <div style={{ flex: 1 }}>
          <div className="xp-bar-track"><div className="xp-bar-fill" style={{ width: progress + '%' }} /></div>
        </div>
        <span style={{ fontSize: 13, color: 'var(--text-secondary)', minWidth: 60, textAlign: 'right' }}>{qIdx + 1}/{chapter.questions.length}</span>
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '2rem 1.5rem', position: 'relative', zIndex: 1 }}>

        {/* Intro phase */}
        <AnimatePresence mode="wait">
          {phase === 'intro' && (
            <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>{chapter.icon}</div>
                <h1 style={{ fontSize: 30, marginBottom: 8, color: chapter.color }}>{chapter.title}</h1>
                <div style={{ display: 'inline-block', background: chapter.color + '18', color: chapter.color, padding: '4px 14px', borderRadius: 99, fontSize: 12, fontWeight: 600, marginBottom: 16 }}>
                  {chapter.difficulty} · +{chapter.xp} XP
                </div>
              </div>

              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>The Story</div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 15 }} dangerouslySetInnerHTML={{ __html: chapter.story.replace(/class='c-name'/g, `style="color:${chapter.color};font-weight:600"`) }} />
              </div>

              <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', padding: '1.25rem', marginBottom: '2rem' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>What you'll learn</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {chapter.concepts.map((c, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: 'var(--text-secondary)' }}>
                      <span style={{ color: chapter.color, marginTop: 2 }}>▸</span>{c}
                    </div>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: 15 }}
                onClick={() => setPhase('question')}>Begin Quest →</button>
            </motion.div>
          )}

          {phase === 'question' && (
            <motion.div key={`q-${qIdx}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>

              {/* Story card */}
              <div style={{ background: 'var(--bg-card)', border: `1px solid ${chapter.color}30`, borderLeft: `3px solid ${chapter.color}`, borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: chapter.color, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8, opacity: 0.7 }}>Chapter {qIdx + 1}</div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 15 }}
                  dangerouslySetInnerHTML={{ __html: q.story.replace(/class='c-name'/g, `style="color:${chapter.color};font-weight:600"`) }} />
              </div>

              {/* Challenge */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Challenge</div>
                <p style={{ fontSize: 17, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>{q.challenge}</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {q.options.map((opt, i) => {
                    const isCorrect = i === q.answer;
                    const isSelected = i === selected;
                    let bg = 'var(--bg-card)', border = 'var(--border)', color = 'var(--text-primary)';
                    if (answered) {
                      if (isCorrect) { bg = 'rgba(0,217,184,0.1)'; border = 'rgba(0,217,184,0.5)'; color = 'var(--accent-teal)'; }
                      else if (isSelected) { bg = 'rgba(255,87,87,0.1)'; border = 'rgba(255,87,87,0.5)'; color = 'var(--accent-red)'; }
                    }
                    return (
                      <motion.button key={i} whileHover={!answered ? { scale: 1.01 } : {}} whileTap={!answered ? { scale: 0.99 } : {}}
                        onClick={() => handleAnswer(i)} disabled={answered}
                        style={{ background: bg, border: `1px solid ${border}`, borderRadius: 'var(--radius-md)', padding: '13px 16px', textAlign: 'left', cursor: answered ? 'default' : 'pointer',
                          color, fontFamily: 'var(--font-body)', fontSize: 14, display: 'flex', gap: 12, alignItems: 'center', transition: 'var(--transition)' }}>
                        <span style={{ width: 24, height: 24, borderRadius: '50%', border: `1px solid ${border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0, color }}>
                          {answered && isCorrect ? '✓' : answered && isSelected && !isCorrect ? '✗' : String.fromCharCode(65 + i)}
                        </span>
                        <span style={{ fontFamily: opt.includes('O(') ? 'var(--font-mono)' : 'var(--font-body)' }}>{opt}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback */}
              <AnimatePresence>
                {answered && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    style={{ background: selected === q.answer ? 'rgba(0,217,184,0.08)' : 'rgba(255,87,87,0.08)',
                      border: `1px solid ${selected === q.answer ? 'rgba(0,217,184,0.3)' : 'rgba(255,87,87,0.3)'}`,
                      borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem', marginBottom: '1.25rem' }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: selected === q.answer ? 'var(--accent-teal)' : 'var(--accent-red)' }}>
                      {selected === q.answer ? '🎯 Correct!' : '💡 Not quite —'}
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{q.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {answered && (
                <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="btn btn-primary"
                  style={{ width: '100%', padding: '13px', fontSize: 15 }} onClick={handleNext}>
                  {isLast ? 'Complete Chapter 🏁' : 'Next Challenge →'}
                </motion.button>
              )}
            </motion.div>
          )}

          {phase === 'complete' && (
            <motion.div key="complete" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', paddingTop: '2rem' }}>
              <div style={{ fontSize: 72, marginBottom: 20 }}>🏆</div>
              <h1 style={{ fontSize: 32, marginBottom: 8, background: `linear-gradient(135deg, ${chapter.color}, var(--accent-teal))`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Chapter Complete!</h1>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{correct}/{chapter.questions.length} questions correct</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: '2rem' }}>
                {[['XP Earned', `+${xpGained}`, 'var(--primary)'],['Score', `${correct}/${chapter.questions.length}`, 'var(--accent-teal)'],['Streak', `${user?.streak || 0}🔥`, 'var(--accent-amber)']].map(([l,v,c]) => (
                  <div key={l} className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                    <div style={{ fontSize: 24, fontWeight: 700, color: c, fontFamily: 'var(--font-display)' }}>{v}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</div>
                  </div>
                ))}
              </div>

              {newBadges.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(255,179,71,0.08)', border: '1px solid rgba(255,179,71,0.3)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-amber)', marginBottom: 12 }}>🎖️ New Badges Unlocked!</div>
                  <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                    {newBadges.map(b => (
                      <div key={b.id} style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', padding: '8px 14px', fontSize: 13, display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span style={{ fontSize: 20 }}>{b.icon}</span>
                        <div style={{ textAlign: 'left' }}>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{b.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={() => navigate('/leaderboard')}>View Leaderboard</button>
                <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Continue Quest →</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
