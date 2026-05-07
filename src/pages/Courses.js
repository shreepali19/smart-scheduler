import React, { useState } from 'react';
import { C, card, btn, badge, input, TYPE_COLORS } from '../styles';
import Modal, { FormGrid, FormRow, Sel } from '../components/Modal';
import { DEPTS, COURSE_TYPES, SEMESTERS } from '../data';

const EMPTY = { code: '', name: '', dept: 'Computer Science', credits: 3, type: 'Lecture', hpw: 3, semester: 'Sem 1', year: 2025 };

export default function CoursesPage({ data, setData }) {
  const [show,   setShow]   = useState(false);
  const [search, setSearch] = useState('');
  const [form,   setForm]   = useState(EMPTY);
  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const add = () => {
    if (!form.code || !form.name) return;
    setData(d => ({ ...d, courses: [...d.courses, { ...form, id: Date.now(), credits: Number(form.credits), hpw: Number(form.hpw) }] }));
    setShow(false); setForm(EMPTY);
  };
  const del = id => setData(d => ({ ...d, courses: d.courses.filter(c => c.id !== id) }));

  const filtered = data.courses.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 22, margin: 0 }}>Courses</h2>
          <p style={{ color: C.muted, fontSize: 13, margin: '4px 0 0' }}>Manage academic courses and their details. Add, edit, and organize course information efficiently.</p>
        </div>
        <button onClick={() => setShow(true)} style={{ ...btn('#8b5cf6'), display: 'flex', alignItems: 'center', gap: 6 }}>+ Add Course</button>
      </div>

      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
          <div style={{ fontWeight: 600, color: '#a78bfa', fontSize: 13 }}>
            All Courses <span style={{ color: C.muted, fontWeight: 400 }}>({filtered.length} registered in the system)</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search courses..."
              style={{ ...input, width: 200, padding: '7px 12px', fontSize: 12 }} />
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid rgba(139,92,246,0.15)` }}>
                {['Course Code','Course Name','Department','Credits','Type','Hrs/Week','Semester','Year','Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', color: C.muted, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', whiteSpace: 'nowrap', letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} style={{ borderBottom: `1px solid rgba(139,92,246,0.06)`, transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(139,92,246,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 14px', color: '#a78bfa', fontWeight: 700, fontSize: 13 }}>{c.code}</td>
                  <td style={{ padding: '12px 14px', color: C.text, fontWeight: 600, fontSize: 13 }}>{c.name}</td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 13 }}>{c.dept}</td>
                  <td style={{ padding: '12px 14px' }}><span style={badge('#6366f1')}>{c.credits}</span></td>
                  <td style={{ padding: '12px 14px' }}><span style={badge(TYPE_COLORS[c.type] || '#8b5cf6')}>{c.type}</span></td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 13 }}>{c.hpw}h</td>
                  <td style={{ padding: '12px 14px' }}><span style={badge('#a855f7')}>{c.semester}</span></td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 13 }}>{c.year}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <button onClick={() => del(c.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', padding: '4px 10px', borderRadius: 6, fontSize: 11, cursor: 'pointer' }}>Delete</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} style={{ padding: 40, textAlign: 'center', color: C.muted, fontSize: 13 }}>No courses found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {show && (
        <Modal title="Add New Course" onClose={() => setShow(false)} onSave={add}>
          <FormGrid>
            <FormRow label="Course Code"><input value={form.code} onChange={e => f('code', e.target.value)} placeholder="CS201" style={input} /></FormRow>
            <FormRow label="Course Name"><input value={form.name} onChange={e => f('name', e.target.value)} placeholder="Data Structures" style={input} /></FormRow>
            <FormRow label="Department"><Sel value={form.dept} onChange={v => f('dept', v)} options={DEPTS} /></FormRow>
            <FormRow label="Type"><Sel value={form.type} onChange={v => f('type', v)} options={COURSE_TYPES} /></FormRow>
            <FormRow label="Credits"><input type="number" value={form.credits} onChange={e => f('credits', e.target.value)} style={input} /></FormRow>
            <FormRow label="Hours / Week"><input type="number" value={form.hpw} onChange={e => f('hpw', e.target.value)} style={input} /></FormRow>
            <FormRow label="Semester"><Sel value={form.semester} onChange={v => f('semester', v)} options={SEMESTERS} /></FormRow>
            <FormRow label="Year"><input type="number" value={form.year} onChange={e => f('year', e.target.value)} style={input} /></FormRow>
          </FormGrid>
        </Modal>
      )}
    </div>
  );
}
