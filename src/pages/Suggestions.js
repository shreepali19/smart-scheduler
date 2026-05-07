import React, { useState } from 'react';
import { C, card, btn, badge, input, STATUS_COLORS } from '../styles';
import { CATEGORIES } from '../data';

const EMPTY = { text: '', author: '', category: 'Other', anonymous: false };

export default function SuggestionsPage({ data, setData }) {
  const [form,    setForm]    = useState(EMPTY);
  const [filter,  setFilter]  = useState('all');
  const [reply,   setReply]   = useState({});
  const [showForm,setShowForm]= useState(false);
  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const submit = () => {
    if (!form.text) return;
    const newSug = {
      id: Date.now(), text: form.text,
      author: form.anonymous ? 'Anonymous' : (form.author || 'Anonymous'),
      category: form.category, upvotes: 0,
      status: 'pending', reply: '',
      date: new Date().toISOString().slice(0, 10),
    };
    setData(d => ({ ...d, suggestions: [newSug, ...d.suggestions] }));
    setForm(EMPTY); setShowForm(false);
  };

  const upvote = id => setData(d => ({ ...d, suggestions: d.suggestions.map(s => s.id === id ? { ...s, upvotes: s.upvotes + 1 } : s) }));

  const saveReply = (id) => {
    setData(d => ({ ...d, suggestions: d.suggestions.map(s => s.id === id ? { ...s, reply: reply[id] || '', status: 'approved' } : s) }));
    setReply(r => ({ ...r, [id]: '' }));
  };

  const del    = id => setData(d => ({ ...d, suggestions: d.suggestions.filter(s => s.id !== id) }));
  const reject = id => setData(d => ({ ...d, suggestions: d.suggestions.map(s => s.id === id ? { ...s, status: 'rejected' } : s) }));

  const catColor = { Timetable: '#6366f1', Teaching: '#8b5cf6', Facilities: '#10b981', Other: '#f59e0b' };

  const filtered = [...data.suggestions]
    .sort((a, b) => b.upvotes - a.upvotes)
    .filter(s => filter === 'all' || s.status === filter || s.category === filter);

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 22, margin: 0 }}>💡 Suggestions</h2>
          <p style={{ color: C.muted, fontSize: 13, margin: '4px 0 0' }}>Student feedback box — upvote ideas you agree with!</p>
        </div>
        <button onClick={() => setShowForm(s => !s)} style={{ ...btn('linear-gradient(90deg,#8b5cf6,#6366f1)'), display: 'flex', alignItems: 'center', gap: 6 }}>
          {showForm ? '✕ Close' : '+ Add Suggestion'}
        </button>
      </div>

      {/* Add Suggestion Form */}
      {showForm && (
        <div style={{ ...card, marginBottom: 20, borderColor: 'rgba(139,92,246,0.3)' }}>
          <h4 style={{ color: '#fff', margin: '0 0 16px', fontFamily: "'Space Grotesk',sans-serif" }}>✍️ Submit a Suggestion</h4>
          <textarea
            value={form.text} onChange={e => f('text', e.target.value)}
            placeholder="Apni suggestion likhiye... (Write your suggestion)"
            rows={3}
            style={{ ...input, resize: 'vertical', marginBottom: 12 }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <label style={{ color: C.muted, fontSize: 12, display: 'block', marginBottom: 5 }}>Category</label>
              <select value={form.category} onChange={e => f('category', e.target.value)}
                style={{ ...input, padding: '10px 12px' }}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ color: C.muted, fontSize: 12, display: 'block', marginBottom: 5 }}>Your Name (optional)</label>
              <input value={form.author} onChange={e => f('author', e.target.value)}
                placeholder="Anonymous" style={input} disabled={form.anonymous} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <input type="checkbox" id="anon" checked={form.anonymous} onChange={e => f('anonymous', e.target.checked)} />
            <label htmlFor="anon" style={{ color: C.muted, fontSize: 13, cursor: 'pointer' }}>Submit anonymously</label>
          </div>
          <button onClick={submit} style={{ ...btn('#8b5cf6') }}>Submit Suggestion 💡</button>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total',    val: data.suggestions.length,                                         color: '#8b5cf6' },
          { label: 'Pending',  val: data.suggestions.filter(s => s.status === 'pending').length,     color: '#f59e0b' },
          { label: 'Approved', val: data.suggestions.filter(s => s.status === 'approved').length,    color: '#10b981' },
          { label: 'Top Votes',val: Math.max(...data.suggestions.map(s => s.upvotes), 0),            color: '#6366f1' },
        ].map(s => (
          <div key={s.label} style={{ ...card, textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: s.color, fontFamily: "'Space Grotesk',sans-serif" }}>{s.val}</div>
            <div style={{ color: C.muted, fontSize: 12, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {['all', 'pending', 'approved', 'rejected', ...CATEGORIES].map(f2 => (
          <button key={f2} onClick={() => setFilter(f2)} style={{
            padding: '6px 14px', borderRadius: 20, border: `1px solid ${filter === f2 ? '#8b5cf6' : C.border}`,
            background: filter === f2 ? 'rgba(139,92,246,0.2)' : 'transparent',
            color: filter === f2 ? '#a78bfa' : C.muted,
            fontSize: 12, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize',
          }}>{f2}</button>
        ))}
      </div>

      {/* Suggestions list */}
      <div style={{ display: 'grid', gap: 14 }}>
        {filtered.length === 0 && (
          <div style={{ ...card, textAlign: 'center', color: C.muted, padding: 48 }}>No suggestions found.</div>
        )}
        {filtered.map(s => (
          <div key={s.id} style={{ ...card, borderLeft: `4px solid ${STATUS_COLORS[s.status] || '#8b5cf6'}` }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              {/* Upvote */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <button onClick={() => upvote(s.id)} style={{
                  background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.25)',
                  color: '#a78bfa', width: 44, height: 44, borderRadius: 10,
                  fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>👍</button>
                <div style={{ color: '#a78bfa', fontWeight: 800, fontSize: 16, fontFamily: "'Space Grotesk',sans-serif" }}>{s.upvotes}</div>
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <div style={{ color: C.text, fontSize: 15, marginBottom: 8, lineHeight: 1.6 }}>{s.text}</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: s.reply ? 10 : 0 }}>
                  <span style={badge(catColor[s.category] || '#8b5cf6')}>{s.category}</span>
                  <span style={badge(STATUS_COLORS[s.status] || '#8b5cf6')}>{s.status}</span>
                  <span style={{ color: C.muted, fontSize: 11 }}>👤 {s.author} · 📅 {s.date}</span>
                </div>

                {/* Reply shown */}
                {s.reply && (
                  <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 8, padding: '10px 14px', marginTop: 10 }}>
                    <div style={{ color: '#10b981', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>✅ Admin Response:</div>
                    <div style={{ color: C.text, fontSize: 13 }}>{s.reply}</div>
                  </div>
                )}

                {/* Admin reply input */}
                {s.status === 'pending' && (
                  <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <input
                      value={reply[s.id] || ''}
                      onChange={e => setReply(r => ({ ...r, [s.id]: e.target.value }))}
                      placeholder="Admin reply..."
                      style={{ ...input, flex: 1, minWidth: 200, padding: '8px 12px', fontSize: 12 }}
                    />
                    <button onClick={() => saveReply(s.id)} style={{ ...btn('#10b981'), fontSize: 12, padding: '8px 14px' }}>✅ Approve</button>
                    <button onClick={() => reject(s.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', padding: '8px 14px', borderRadius: 7, fontSize: 12, cursor: 'pointer' }}>❌ Reject</button>
                    <button onClick={() => del(s.id)} style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, color: C.muted, padding: '8px 12px', borderRadius: 7, fontSize: 12, cursor: 'pointer' }}>🗑</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
