export const C = {
  bg:       '#0a0a1a',
  sidebar:  '#0d0b2e',
  surface:  'rgba(255,255,255,0.03)',
  border:   'rgba(139,92,246,0.15)',
  border2:  'rgba(139,92,246,0.25)',
  purple:   '#8b5cf6',
  purple2:  '#6366f1',
  text:     '#e2e8f0',
  muted:    'rgba(255,255,255,0.35)',
  faint:    'rgba(255,255,255,0.15)',
  success:  '#10b981',
  warning:  '#f59e0b',
  danger:   '#ef4444',
  info:     '#06b6d4',
};

export const card = {
  background: C.surface,
  border: `1px solid ${C.border}`,
  borderRadius: 14,
  padding: 20,
};

export const input = {
  width: '100%', padding: '10px 14px', borderRadius: 8,
  border: `1px solid ${C.border2}`,
  background: 'rgba(255,255,255,0.05)', color: C.text,
  fontSize: 13, outline: 'none', boxSizing: 'border-box',
  fontFamily: 'inherit',
};

export const btn = (bg = '#8b5cf6', color = '#fff') => ({
  background: bg, border: 'none', color,
  padding: '9px 18px', borderRadius: 8,
  fontWeight: 600, fontSize: 13, cursor: 'pointer',
  transition: 'opacity 0.2s',
});

export const badge = (color = '#8b5cf6') => ({
  background: color + '22', color,
  border: `1px solid ${color}33`,
  padding: '2px 10px', borderRadius: 20,
  fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap',
});

export const TYPE_COLORS = {
  Lecture:       '#6366f1',
  Lab:           '#10b981',
  Tutorial:      '#f59e0b',
  Seminar:       '#8b5cf6',
  Classroom:     '#6366f1',
  'Lecture Hall':'#8b5cf6',
};

export const STATUS_COLORS = {
  published: '#10b981',
  draft:     '#f59e0b',
  pending:   '#f59e0b',
  approved:  '#10b981',
  rejected:  '#ef4444',
};
