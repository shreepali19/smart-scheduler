import React, { useState } from 'react';
import { INIT_DATA } from './data';
import Sidebar          from './components/Sidebar';
import Topbar           from './components/Topbar';
import Dashboard        from './pages/Dashboard';
import CoursesPage      from './pages/Courses';
import FacultyPage      from './pages/Faculty';
import RoomsPage        from './pages/Rooms';
import TimetablesPage   from './pages/Timetables';
import SuggestionsPage  from './pages/Suggestions';
import NotificationsPage from './pages/Notifications';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [data, setData] = useState(INIT_DATA);

  const unread = data.notifications.filter(n => !n.read).length;

  const markRead = (id) => {
    if (id === 'all') {
      setData(d => ({ ...d, notifications: d.notifications.map(n => ({ ...n, read: true })) }));
    } else {
      setData(d => ({ ...d, notifications: d.notifications.map(n => n.id === id ? { ...n, read: true } : n) }));
    }
  };

  const renderPage = () => {
    switch (page) {
      case 'dashboard':     return <Dashboard          data={data} setPage={setPage} />;
      case 'courses':       return <CoursesPage        data={data} setData={setData} />;
      case 'faculty':       return <FacultyPage        data={data} setData={setData} />;
      case 'rooms':         return <RoomsPage          data={data} setData={setData} />;
      case 'timetables':    return <TimetablesPage     data={data} setData={setData} />;
      case 'suggestions':   return <SuggestionsPage    data={data} setData={setData} />;
      case 'notifications': return <NotificationsPage  data={data} setData={setData} />;
      default:              return <Dashboard          data={data} setPage={setPage} />;
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: '#0a0a1a',
      fontFamily: "'DM Sans','Segoe UI',sans-serif",
      color: '#e2e8f0',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.3); border-radius: 4px; }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2); }
        input:focus, select:focus, textarea:focus { border-color: rgba(139,92,246,0.5) !important; }
        select option { background: #1a1040; color: #e2e8f0; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Sidebar page={page} setPage={setPage} unread={unread} />

      <div style={{ flex: 1, overflowY: 'auto', minHeight: '100vh' }}>
        <Topbar
          page={page} setPage={setPage}
          notifications={data.notifications}
          onMarkRead={markRead}
        />
        <div style={{ padding: '28px 28px' }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
