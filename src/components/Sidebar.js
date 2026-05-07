import React from 'react';
import { C } from '../styles';

const NAV = [
  { id: 'dashboard',     icon: '⬛', label: 'Dashboard'     },
  { id: 'courses',       icon: '📘', label: 'Courses'       },
  { id: 'faculty',       icon: '👨‍🏫', label: 'Faculty'       },
  { id: 'rooms',         icon: '🏫', label: 'Rooms'         },
  { id: 'timetables',    icon: '📅', label: 'Timetables'    },
  { id: 'suggestions',   icon: '💡', label: 'Suggestions'   },
  { id: 'notifications', icon: '🔔', label: 'Notifications' },
];

export default function Sidebar({ page, setPage, unread }) {
  return (
    <div style={{
      width: 220, minHeight: '100vh', flexShrink: 0,
      background: `linear-gradient(180deg, #13103a 0%, ${C.sidebar} 100%)`,
      borderRight: `1px solid ${C.border}`,
      display: 'flex', flexDirection: 'column',
      position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
    }}>
      {/* Logo */}
      <div style={{ padding: '22px 20px 16px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg,#8b5cf6,#6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}>🎓</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: '#fff', fontFamily: "'Space Grotesk',sans-serif", lineHeight: 1.1 }}>Smart</div>
            <div style={{ fontWeight: 700, fontSize: 15, color: C.purple, fontFamily: "'Space Grotesk',sans-serif", lineHeight: 1.1 }}>Scheduler</div>
          </div>
        </div>
        <div style={{ color: C.faint, fontSize: 10, marginTop: 8, letterSpacing: 0.5 }}>Smart Classroom System</div>
      </div>

      {/* Nav links */}
      <nav style={{ padding: '12px 10px', flex: 1 }}>
        {NAV.map(n => {
          const active = page === n.id;
          return (
            <button
              key={n.id}
              onClick={() => setPage(n.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                width: '100%', padding: '10px 12px', borderRadius: 9,
                background: active ? 'rgba(139,92,246,0.2)' : 'transparent',
                border: active ? '1px solid rgba(139,92,246,0.3)' : '1px solid transparent',
                color: active ? '#a78bfa' : C.muted,
                fontWeight: active ? 600 : 400,
                fontSize: 13, cursor: 'pointer', textAlign: 'left',
                marginBottom: 2, transition: 'all 0.15s', position: 'relative',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(139,92,246,0.08)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 15 }}>{n.icon}</span>
              {n.label}
              {n.id === 'notifications' && unread > 0 && (
                <span style={{
                  marginLeft: 'auto', background: C.danger, color: '#fff',
                  borderRadius: '50%', width: 18, height: 18, fontSize: 10,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
                }}>{unread}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom user */}
      <div style={{ padding: '14px 14px 20px', borderTop: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg,#8b5cf6,#6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
          }}>👤</div>
          <div>
            <div style={{ color: C.text, fontWeight: 600, fontSize: 12 }}>Admin</div>
            <div style={{ color: C.faint, fontSize: 10 }}>admin@school.edu</div>
          </div>
        </div>
      </div>
    </div>
  );
}
