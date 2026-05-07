import React from 'react';
import { C, btn } from '../styles';

export default function Modal({ title, onClose, onSave, saveLabel = 'Save', children }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
      zIndex: 200, display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: 16,
    }} onClick={onClose}>
      <div style={{
        background: '#13103a', borderRadius: 18, padding: 28,
        width: '100%', maxWidth: 540,
        border: `1px solid ${C.border2}`,
        maxHeight: '90vh', overflowY: 'auto',
        boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17, margin: 0 }}>
            {title}
          </h3>
          <button onClick={onClose} style={{
            background: 'rgba(255,255,255,0.05)', border: 'none',
            color: '#94a3b8', width: 30, height: 30,
            borderRadius: 7, cursor: 'pointer', fontSize: 15,
          }}>✕</button>
        </div>

        {children}

        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          <button onClick={onSave} style={{
            ...btn('linear-gradient(90deg,#8b5cf6,#6366f1)'),
            flex: 1, padding: '12px',
          }}>{saveLabel}</button>
          <button onClick={onClose} style={{
            flex: 1, background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#94a3b8', padding: '12px', borderRadius: 8,
            cursor: 'pointer', fontSize: 14,
          }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export function FormGrid({ children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
      {children}
    </div>
  );
}

export function FormRow({ label, full, children }) {
  return (
    <div style={{ gridColumn: full ? '1 / -1' : 'auto' }}>
      <label style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, display: 'block', marginBottom: 5 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function Sel({ value, onChange, options }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} style={{
      width: '100%', padding: '10px 12px', borderRadius: 8,
      border: '1px solid rgba(139,92,246,0.25)',
      background: 'rgba(255,255,255,0.05)', color: '#e2e8f0',
      fontSize: 13, outline: 'none', fontFamily: 'inherit',
    }}>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
