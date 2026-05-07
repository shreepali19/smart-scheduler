import React, { useState } from 'react';
import { C, card, btn, badge, input } from '../styles';
import Modal, { FormGrid, FormRow, Sel } from '../components/Modal';
import { DEPTS, DESIG } from '../data';

const EMPTY = { name: '', email: '', dept: 'Computer Science', designation: 'Lecturer', specialization: '', maxHours: 18, availability: 'Mon-Fri 9AM-5PM' };

export default function FacultyPage({ data, setData }) {
  const [show,   setShow]   = useState(false);
  const [search, setSearch] = useState('');
  const [form,   setForm]   = useState(EMPTY);
  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const add = () => {
    if (!form.name || !form.email) return;
    setData(d => ({ ...d, faculty: [...d.faculty, { ...form, id: Date.now(), maxHours: Number(form.maxHours) }] }));
    setShow(false); setForm(EMPTY);
  };
  const del = id => setData(d => ({ ...d, faculty: d.faculty.filter(x => x.id !== id) }));

  const filtered = data.faculty.filter(x =>
    !search || x.name.toLowerCase().includes(search.toLowerCase()) || x.dept.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 22, margin: 0 }}>Faculty</h2>
          <p style={{ color: C.muted, fontSize: 13, margin: '4px 0 0' }}>Manage faculty members and their information. Add, edit, and organize teaching staff.</p>
        </div>
        <button onClick={() => setShow(true)} style={{ ...btn('#8b5cf6'), display: 'flex', alignItems: 'center', gap: 6 }}>+ Add Faculty</button>
      </div>

      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
          <div style={{ fontWeight: 600, color: '#a78bfa', fontSize: 13 }}>
            All Faculty <span style={{ color: C.muted, fontWeight: 400 }}>({filtered.length} members registered)</span>
          </div>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search faculty..."
            style={{ ...input, width: 200, padding: '7px 12px', fontSize: 12 }} />
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(139,92,246,0.15)' }}>
                {['Name', 'Department', 'Designation', 'Specialization', 'Max Hrs/Week', 'Availability', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', color: C.muted, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', whiteSpace: 'nowrap', letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(x => (
                <tr key={x.id} style={{ borderBottom: '1px solid rgba(139,92,246,0.06)', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(139,92,246,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ color: C.text, fontWeight: 600, fontSize: 13 }}>{x.name}</div>
                    <div style={{ color: C.muted, fontSize: 11, marginTop: 2 }}>📧 {x.email}</div>
                  </td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 13 }}>{x.dept}</td>
                  <td style={{ padding: '12px 14px' }}><span style={badge('#6366f1')}>{x.designation}</span></td>
                  <td style={{ padding: '12px 14px' }}><span style={badge('#10b981')}>{x.specialization || '—'}</span></td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 13 }}>🕐 {x.maxHours}h</td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 12 }}>{x.availability}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <button onClick={() => del(x.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', padding: '4px 10px', borderRadius: 6, fontSize: 11, cursor: 'pointer' }}>Delete</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ padding: 40, textAlign: 'center', color: C.muted }}>No faculty found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {show && (
        <Modal title="Add New Faculty" onClose={() => setShow(false)} onSave={add}>
          <FormGrid>
            <FormRow label="Full Name"><input value={form.name} onChange={e => f('name', e.target.value)} placeholder="Dr. Ramesh Sharma" style={input} /></FormRow>
            <FormRow label="Email"><input type="email" value={form.email} onChange={e => f('email', e.target.value)} placeholder="ramesh@school.edu" style={input} /></FormRow>
            <FormRow label="Department"><Sel value={form.dept} onChange={v => f('dept', v)} options={DEPTS} /></FormRow>
            <FormRow label="Designation"><Sel value={form.designation} onChange={v => f('designation', v)} options={DESIG} /></FormRow>
            <FormRow label="Specialization"><input value={form.specialization} onChange={e => f('specialization', e.target.value)} placeholder="Algorithms" style={input} /></FormRow>
            <FormRow label="Max Hours/Week"><input type="number" value={form.maxHours} onChange={e => f('maxHours', e.target.value)} style={input} /></FormRow>
            <FormRow label="Availability" full><input value={form.availability} onChange={e => f('availability', e.target.value)} placeholder="Mon-Fri 9AM-5PM" style={input} /></FormRow>
          </FormGrid>
        </Modal>
      )}
    </div>
  );
}
