import React, { useState } from 'react';
import { C, card, btn, badge, input, TYPE_COLORS } from '../styles';
import Modal, { FormGrid, FormRow, Sel } from '../components/Modal';
import { ROOM_TYPES } from '../data';

const EMPTY = { name: '', type: 'Classroom', capacity: 40, equipment: '', days: 'Mon-Fri' };

export default function RoomsPage({ data, setData }) {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const add = () => {
    if (!form.name) return;
    setData(d => ({ ...d, rooms: [...d.rooms, { ...form, id: Date.now(), capacity: Number(form.capacity) }] }));
    setShow(false); setForm(EMPTY);
  };
  const del = id => setData(d => ({ ...d, rooms: d.rooms.filter(r => r.id !== id) }));

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 22, margin: 0 }}>Rooms</h2>
          <p style={{ color: C.muted, fontSize: 13, margin: '4px 0 0' }}>Manage classrooms, labs, and other facilities. Add, organize, and track room information with availability schedules.</p>
        </div>
        <button onClick={() => setShow(true)} style={{ ...btn('#8b5cf6'), display: 'flex', alignItems: 'center', gap: 6 }}>+ Add Room</button>
      </div>

      <div style={card}>
        <div style={{ fontWeight: 600, color: '#a78bfa', fontSize: 13, marginBottom: 16 }}>
          All Rooms <span style={{ color: C.muted, fontWeight: 400 }}>({data.rooms.length} available in the system)</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(139,92,246,0.15)' }}>
                {['Room Details', 'Type', 'Capacity', 'Equipment', 'Available Days', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', color: C.muted, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', whiteSpace: 'nowrap', letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rooms.map(r => (
                <tr key={r.id} style={{ borderBottom: '1px solid rgba(139,92,246,0.06)', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(139,92,246,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 14px', color: C.text, fontWeight: 600, fontSize: 13 }}>{r.name}</td>
                  <td style={{ padding: '12px 14px' }}><span style={badge(TYPE_COLORS[r.type] || '#8b5cf6')}>{r.type}</span></td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 13 }}>👥 {r.capacity}</td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 12 }}>{r.equipment}</td>
                  <td style={{ padding: '12px 14px', color: C.muted, fontSize: 12 }}>{r.days}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <button onClick={() => del(r.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', padding: '4px 10px', borderRadius: 6, fontSize: 11, cursor: 'pointer' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {show && (
        <Modal title="Add New Room" onClose={() => setShow(false)} onSave={add}>
          <FormGrid>
            <FormRow label="Room Name"><input value={form.name} onChange={e => f('name', e.target.value)} placeholder="Room A-101" style={input} /></FormRow>
            <FormRow label="Type"><Sel value={form.type} onChange={v => f('type', v)} options={ROOM_TYPES} /></FormRow>
            <FormRow label="Capacity"><input type="number" value={form.capacity} onChange={e => f('capacity', e.target.value)} style={input} /></FormRow>
            <FormRow label="Available Days"><input value={form.days} onChange={e => f('days', e.target.value)} placeholder="Mon-Fri" style={input} /></FormRow>
            <FormRow label="Equipment" full><input value={form.equipment} onChange={e => f('equipment', e.target.value)} placeholder="Projector, AC, Smart Board" style={input} /></FormRow>
          </FormGrid>
        </Modal>
      )}
    </div>
  );
}
