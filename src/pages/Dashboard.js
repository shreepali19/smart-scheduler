import React from 'react';
import { C, card, btn, badge, STATUS_COLORS } from '../styles';

export default function Dashboard({ data, setPage }) {
  const stats = [
    { label: 'Total Courses',       val: data.courses.length,                                        icon: '📘', color: '#6366f1' },
    { label: 'Total Faculty',       val: data.faculty.length,                                        icon: '👨‍🏫', color: '#8b5cf6' },
    { label: 'Total Rooms',         val: data.rooms.length,                                          icon: '🏫', color: '#a855f7' },
    { label: 'Total Timetables',    val: data.timetables.length,                                     icon: '📅', color: '#d946ef' },
    { label: 'Active Conflicts',    val: 0,                                                          icon: '⚠️', color: '#f59e0b' },
    { label: 'Published Schedules', val: data.timetables.filter(t => t.status === 'published').length, icon: '✅', color: '#10b981' },
    { label: 'Pending Suggestions', val: data.suggestions.filter(s => s.status === 'pending').length, icon: '💡', color: '#06b6d4' },
    { label: 'Departments',         val: [...new Set(data.courses.map(c => c.dept))].length,         icon: '🏢', color: '#f43f5e' },
  ];

  const quickActions = [
    { label: '+ Add Course',          page: 'courses',    gradient: false },
    { label: '+ Add Faculty',         page: 'faculty',    gradient: false },
    { label: '+ Add Room',            page: 'rooms',      gradient: false },
    { label: '✨ Generate Timetable', page: 'timetables', gradient: true  },
  ];

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(175px,1fr))', gap: 14, marginBottom: 28 }}>
        {stats.map(s => (
          <div key={s.label} style={{ ...card, cursor: 'default', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.35)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'none'; }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: s.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{s.icon}</div>
              <div style={{ fontSize: 30, fontWeight: 800, color: s.color, fontFamily: "'Space Grotesk',sans-serif" }}>{s.val}</div>
            </div>
            <div style={{ color: C.muted, fontSize: 12 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, alignItems: 'start' }}>
        {/* Recent Timetables */}
        <div style={card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: 16, fontFamily: "'Space Grotesk',sans-serif" }}>Recent Timetables</div>
              <div style={{ color: C.muted, fontSize: 12 }}>Latest generated schedules and their status</div>
            </div>
            <button onClick={() => setPage('timetables')} style={{
              ...btn('rgba(139,92,246,0.15)', '#a78bfa'),
              border: '1px solid rgba(139,92,246,0.25)', fontSize: 12,
            }}>View All</button>
          </div>

          {data.timetables.map(t => (
            <div key={t.id} style={{
              padding: '14px 0', borderBottom: `1px solid rgba(139,92,246,0.08)`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{ fontWeight: 600, color: C.text, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {t.name}
                  <span style={badge(STATUS_COLORS[t.status])}>{t.status}</span>
                </div>
                <div style={{ color: C.muted, fontSize: 12, marginTop: 4 }}>
                  {t.dept} · {t.semester} · {t.classes} classes scheduled
                </div>
              </div>
              <button style={{ ...btn('rgba(139,92,246,0.12)', '#a78bfa'), border: '1px solid rgba(139,92,246,0.2)', fontSize: 12 }}>
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Quick Actions */}
          <div style={card}>
            <div style={{ fontWeight: 700, color: '#fff', fontSize: 14, marginBottom: 14, fontFamily: "'Space Grotesk',sans-serif" }}>
              Quick Actions
            </div>
            {quickActions.map(a => (
              <button key={a.label} onClick={() => setPage(a.page)} style={{
                display: 'block', width: '100%', marginBottom: 8, padding: '10px 14px',
                background: a.gradient ? 'linear-gradient(90deg,#8b5cf6,#6366f1)' : 'rgba(255,255,255,0.04)',
                border: a.gradient ? 'none' : `1px solid ${C.border}`,
                borderRadius: 8, color: a.gradient ? '#fff' : '#a78bfa',
                fontWeight: 600, fontSize: 13, cursor: 'pointer', textAlign: 'left',
                transition: 'opacity 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                {a.label}
              </button>
            ))}
          </div>

          {/* Recent Notifications */}
          <div style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: 14, fontFamily: "'Space Grotesk',sans-serif" }}>Notifications</div>
              <button onClick={() => setPage('notifications')} style={{ background: 'none', border: 'none', color: C.purple, fontSize: 12, cursor: 'pointer' }}>View All</button>
            </div>
            {data.notifications.slice(0, 3).map(n => (
              <div key={n.id} style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 15 }}>{n.type === 'success' ? '✅' : n.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                <div>
                  <div style={{ color: C.text, fontSize: 12, fontWeight: 600 }}>{n.title}</div>
                  <div style={{ color: C.muted, fontSize: 11, marginTop: 2 }}>{n.time}</div>
                </div>
                {!n.read && <div style={{ marginLeft: 'auto', width: 7, height: 7, borderRadius: '50%', background: C.purple, flexShrink: 0, marginTop: 4 }} />}
              </div>
            ))}
          </div>

          {/* Top Suggestions */}
          <div style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: 14, fontFamily: "'Space Grotesk',sans-serif" }}>Top Suggestions</div>
              <button onClick={() => setPage('suggestions')} style={{ background: 'none', border: 'none', color: C.purple, fontSize: 12, cursor: 'pointer' }}>View All</button>
            </div>
            {[...data.suggestions].sort((a, b) => b.upvotes - a.upvotes).slice(0, 2).map(s => (
              <div key={s.id} style={{ marginBottom: 10, paddingBottom: 10, borderBottom: `1px solid ${C.border}` }}>
                <div style={{ color: C.text, fontSize: 12, marginBottom: 4 }}>{s.text}</div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={badge('#f59e0b')}>👍 {s.upvotes}</span>
                  <span style={badge(STATUS_COLORS[s.status])}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
