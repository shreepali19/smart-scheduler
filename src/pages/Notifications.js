import React from 'react';
import { C, card, btn } from '../styles';

export default function NotificationsPage({ data, setData }) {
  const markAll = () => setData(d => ({ ...d, notifications: d.notifications.map(n => ({ ...n, read: true })) }));
  const markOne = id => setData(d => ({ ...d, notifications: d.notifications.map(n => n.id === id ? { ...n, read: true } : n) }));
  const del     = id => setData(d => ({ ...d, notifications: d.notifications.filter(n => n.id !== id) }));

  const unread = data.notifications.filter(n => !n.read).length;

  const typeIcon  = { success: '✅', warning: '⚠️', info: 'ℹ️' };
  const typeColor = { success: '#10b981', warning: '#f59e0b', info: '#6366f1' };

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 22, margin: 0 }}>Notifications</h2>
          <p style={{ color: C.muted, fontSize: 13, margin: '4px 0 0' }}>System alerts, updates, and important information.</p>
        </div>
        {unread > 0 && (
          <button onClick={markAll} style={{ ...btn('rgba(139,92,246,0.15)', '#a78bfa'), border: '1px solid rgba(139,92,246,0.25)' }}>
            ✓ Mark All Read ({unread})
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gap: 12 }}>
        {data.notifications.length === 0 && (
          <div style={{ ...card, textAlign: 'center', color: C.muted, padding: 60 }}>No notifications.</div>
        )}
        {data.notifications.map(n => (
          <div key={n.id} style={{
            ...card,
            display: 'flex', gap: 16, alignItems: 'flex-start',
            borderLeft: `4px solid ${typeColor[n.type] || '#8b5cf6'}`,
            opacity: n.read ? 0.6 : 1,
            transition: 'opacity 0.2s',
          }}>
            <div style={{ fontSize: 24, flexShrink: 0 }}>{typeIcon[n.type] || 'ℹ️'}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0', fontSize: 15 }}>{n.title}</div>
              <div style={{ color: C.muted, fontSize: 13, margin: '5px 0 6px', lineHeight: 1.5 }}>{n.msg}</div>
              <div style={{ color: C.faint, fontSize: 12 }}>🕐 {n.time}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              {!n.read && (
                <button onClick={() => markOne(n.id)} style={{ ...btn('rgba(139,92,246,0.15)', '#a78bfa'), border: '1px solid rgba(139,92,246,0.2)', fontSize: 12, padding: '5px 12px' }}>
                  Mark Read
                </button>
              )}
              <button onClick={() => del(n.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', padding: '5px 10px', borderRadius: 7, fontSize: 12, cursor: 'pointer' }}>
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
