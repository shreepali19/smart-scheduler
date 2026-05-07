import React, { useState } from 'react';
import { C, btn, badge } from '../styles';

const PAGE_LABELS = {
  dashboard:     'Dashboard',
  courses:       'Courses',
  faculty:       'Faculty',
  rooms:         'Rooms',
  timetables:    'Timetables',
  suggestions:   'Suggestions',
  notifications: 'Notifications',
};

const PAGE_DESC = {
  dashboard:     'Welcome to your Smart Classroom Scheduler',
  courses:       'Manage academic courses and their details',
  faculty:       'Manage faculty members and teaching staff',
  rooms:         'Manage classrooms, labs, and facilities',
  timetables:    'Generate and manage class schedules',
  suggestions:   'Student feedback and suggestions',
  notifications: 'System alerts and updates',
};

export default function Topbar({ page, setPage, notifications, onMarkRead }) {
  const [open, setOpen] = useState(false);
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div style={{
      background: 'rgba(13,11,46,0.97)', backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${C.border}`,
      padding: '0 28px', height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 40,
    }}>
      <div>
        <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 20, color: '#fff' }}>
          {PAGE_LABELS[page] || page}
        </div>
        <div style={{ color: C.muted, fontSize: 12 }}>{PAGE_DESC[page] || ''}</div>
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        {page === 'dashboard' && (
          <>
            <button onClick={() => setPage('timetables')} style={{
              ...btn('transparent', '#a78bfa'),
              border: '1px solid rgba(139,92,246,0.4)',
            }}>📅 View Timetables</button>
            <button onClick={() => setPage('timetables')} style={{
              ...btn('linear-gradient(90deg,#8b5cf6,#6366f1)'),
            }}>✨ Generate New</button>
          </>
        )}

        {/* Notification bell */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => setOpen(o => !o)} style={{
            ...btn('rgba(139,92,246,0.12)', '#a78bfa'),
            border: '1px solid rgba(139,92,246,0.2)',
            padding: '9px 12px', position: 'relative',
          }}>
            🔔
            {unread > 0 && (
              <span style={{
                position: 'absolute', top: -4, right: -4,
                background: C.danger, color: '#fff',
                borderRadius: '50%', width: 16, height: 16,
                fontSize: 9, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontWeight: 700,
              }}>{unread}</span>
            )}
          </button>

          {open && (
            <div style={{
              position: 'absolute', right: 0, top: 48, width: 310,
              background: '#13103a', border: `1px solid ${C.border}`,
              borderRadius: 14, zIndex: 100,
              boxShadow: '0 20px 60px rgba(0,0,0,0.6)', overflow: 'hidden',
            }}>
              <div style={{ padding: '12px 16px', borderBottom: `1px solid ${C.border}`, fontWeight: 700, fontSize: 13, color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
                Notifications
                <button onClick={() => { onMarkRead('all'); setOpen(false); }} style={{ background: 'none', border: 'none', color: C.purple, fontSize: 12, cursor: 'pointer' }}>Mark all read</button>
              </div>
              {notifications.map(n => (
                <div key={n.id} onClick={() => onMarkRead(n.id)} style={{
                  padding: '12px 16px', borderBottom: `1px solid rgba(139,92,246,0.06)`,
                  cursor: 'pointer', background: n.read ? 'transparent' : 'rgba(139,92,246,0.06)',
                  transition: 'background 0.2s',
                }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 14 }}>{n.type === 'success' ? '✅' : n.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                    <div>
                      <div style={{ color: C.text, fontSize: 12, fontWeight: 600 }}>{n.title}</div>
                      <div style={{ color: C.muted, fontSize: 11, marginTop: 2 }}>{n.msg}</div>
                      <div style={{ color: C.faint, fontSize: 10, marginTop: 4 }}>{n.time}</div>
                    </div>
                    {!n.read && <div style={{ marginLeft: 'auto', width: 7, height: 7, borderRadius: '50%', background: C.purple, flexShrink: 0 }} />}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
