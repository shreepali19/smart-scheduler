import React, { useState } from 'react';
import { C, card, btn, badge, input, STATUS_COLORS } from '../styles';
import Modal, { FormGrid, FormRow, Sel } from '../components/Modal';
import { DEPTS, SEMESTERS } from '../data';

const EMPTY = { name: '', dept: 'Computer Science', semester: 'Sem 1', status: 'draft', classes: 20 };

export default function TimetablesPage({ data, setData }) {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const add = () => {
    if (!form.name) return;
    setData(d => ({ ...d, timetables: [...d.timetables, { ...form, id: Date.now(), classes: Number(form.classes) }] }));
    setShow(false); setForm(EMPTY);
  };
  const del     = id => setData(d => ({ ...d, timetables: d.timetables.filter(t => t.id !== id) }));
  const publish = id => setData(d => ({ ...d, timetables: d.timetables.map(t => t.id === id ? { ...t, status: 'published' } : t) }));

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 22, margin: 0 }}>Timetables</h2>
          <p style={{ color: C.muted, fontSize: 13, margin: '4px 0 0' }}>Generate and manage optimized class schedules for departments and semesters.</p>
        </div>
        <button onClick={() => setShow(true)} style={{ ...btn('linear-gradient(90deg,#8b5cf6,#6366f1)'), display: 'flex', alignItems: 'center', gap: 6 }}>✨ Generate Timetable</button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Total',     val: data.timetables.length,                                         color: '#8b5cf6' },
          { label: 'Published', val: data.timetables.filter(t => t.status === 'published').length,   color: '#10b981' },
          { label: 'Drafts',    val: data.timetables.filter(t => t.status === 'draft').length,       color: '#f59e0b' },
          { label: 'Total Classes', val: data.timetables.reduce((s, t) => s + t.classes, 0),         color: '#6366f1' },
        ].map(s => (
          <div key={s.label} style={{ ...card, textAlign: 'center' }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: s.color, fontFamily: "'Space Grotesk',sans-serif" }}>{s.val}</div>
            <div style={{ color: C.muted, fontSize: 12, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 16 }}>
        {data.timetables.map(t => (
          <div key={t.id} style={{
            ...card,
            borderLeft: `4px solid ${STATUS_COLORS[t.status] || '#8b5cf6'}`,
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = STATUS_COLORS[t.status]; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = STATUS_COLORS[t.status]; e.currentTarget.style.transform = 'none'; }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0', fontSize: 15 }}>{t.name}</div>
              <span style={badge(STATUS_COLORS[t.status])}>{t.status}</span>
            </div>
            <div style={{ color: C.muted, fontSize: 13, marginBottom: 4 }}>📚 {t.dept}</div>
            <div style={{ color: C.muted, fontSize: 13, marginBottom: 16 }}>📅 {t.semester} · {t.classes} classes scheduled</div>

            {/* Progress bar */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 999, height: 5, marginBottom: 16, overflow: 'hidden' }}>
              <div style={{
                width: t.status === 'published' ? '100%' : '60%',
                height: '100%',
                background: `linear-gradient(90deg, ${STATUS_COLORS[t.status]}, ${STATUS_COLORS[t.status]}88)`,
                borderRadius: 999,
              }} />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {t.status === 'draft' && (
                <button onClick={() => publish(t.id)} style={{ ...btn('#10b981'), fontSize: 12, padding: '6px 14px' }}>✅ Publish</button>
              )}
              <button style={{ ...btn('rgba(139,92,246,0.15)', '#a78bfa'), border: '1px solid rgba(139,92,246,0.2)', fontSize: 12, padding: '6px 14px' }}>View Details</button>
              <button onClick={() => del(t.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', padding: '6px 12px', borderRadius: 7, fontSize: 12, cursor: 'pointer' }}>🗑</button>
            </div>
          </div>
        ))}
      </div>

      {show && (
        <Modal title="✨ Generate New Timetable" onClose={() => setShow(false)} onSave={add} saveLabel="Generate">
          <FormGrid>
            <FormRow label="Timetable Name" full><input value={form.name} onChange={e => f('name', e.target.value)} placeholder="CS Sem 1 — 2025" style={input} /></FormRow>
            <FormRow label="Department"><Sel value={form.dept} onChange={v => f('dept', v)} options={DEPTS} /></FormRow>
            <FormRow label="Semester"><Sel value={form.semester} onChange={v => f('semester', v)} options={SEMESTERS} /></FormRow>
            <FormRow label="No. of Classes"><input type="number" value={form.classes} onChange={e => f('classes', e.target.value)} style={input} /></FormRow>
          </FormGrid>
          <div style={{ marginTop: 14, background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 8, padding: '12px 14px', fontSize: 12, color: '#a78bfa' }}>
            ✨ AI will automatically assign faculty, rooms, and time slots based on availability.
          </div>
        </Modal>
      )}
    </div>
  );
}
