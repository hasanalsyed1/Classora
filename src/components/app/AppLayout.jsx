import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Home,
  Layers,
  LayoutDashboard,
  LineChart,
  Menu,
  Moon,
  Sun,
  X
} from 'lucide-react';
import Logo from '../Logo';

const PRIMARY_NAV = [
  { label: 'Dashboard', to: '/app', icon: LayoutDashboard, end: true },
  { label: 'Planner', to: '/app/planner', icon: Calendar },
  { label: 'Assignments', to: '/app/assignments', icon: CheckCircle2 }
];

const UPCOMING_NAV = [
  { label: 'Notes', to: '/app/notes', icon: BookOpen },
  { label: 'Flashcards', to: '/app/flashcards', icon: Layers },
  { label: 'Focus Timer', to: '/app/focus', icon: Clock },
  { label: 'Grades', to: '/app/grades', icon: LineChart },
  { label: 'Timetable', to: '/app/timetable', icon: GraduationCap }
];

const ROUTE_TITLES = {
  '/app': 'Dashboard',
  '/app/planner': 'Planner',
  '/app/assignments': 'Assignments',
  '/app/notes': 'Notes',
  '/app/flashcards': 'Flashcards',
  '/app/focus': 'Focus Timer',
  '/app/grades': 'Grades',
  '/app/timetable': 'Timetable'
};

export default function AppLayout({ theme, onToggleTheme }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const currentTitle = ROUTE_TITLES[location.pathname] || 'Student Workspace';

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="workspace">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={closeSidebar}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Workspace navigation">
        <div className="sidebar-header">
          <Logo to="/app" />
          <button
            type="button"
            className="icon-btn sidebar-close"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Core</div>
          {PRIMARY_NAV.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={closeSidebar}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}

          <div className="sidebar-section-label">Study Tools</div>
          {UPCOMING_NAV.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeSidebar}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/" className="sidebar-link">
            <Home size={18} />
            <span>Back to website</span>
          </NavLink>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn sidebar-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={18} />
            </button>
            <span className="topbar-title">{currentTitle}</span>
          </div>

          <div className="topbar-actions">
            <span className="pill pill-blue">Local Preview</span>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </header>

        <main className="workspace-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
