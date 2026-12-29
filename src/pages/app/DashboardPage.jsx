import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Plus,
  Target,
  TrendingUp
} from 'lucide-react';
import Button from '../../components/Button';
import {
  getAssignments,
  getGoals,
  getPlannerItems,
  saveAssignments
} from '../../services/storage';

const PRIORITY_CLASS = {
  High: 'pill-danger',
  Medium: 'pill-warning',
  Low: 'pill-green'
};

export default function DashboardPage() {
  const [assignments, setAssignments] = useState(getAssignments);
  const [planner] = useState(getPlannerItems);
  const [goals] = useState(getGoals);

  const todayISO = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const pending = assignments.filter((a) => !a.completed).length;
    const completed = assignments.filter((a) => a.completed).length;
    const todayTasks = planner.filter((p) => p.date === todayISO).length;
    const completionRate = assignments.length
      ? Math.round((completed / assignments.length) * 100)
      : 0;
    return { pending, completed, todayTasks, completionRate };
  }, [assignments, planner, todayISO]);

  const upcoming = useMemo(() => {
    return [...assignments]
      .filter((a) => !a.completed)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 4);
  }, [assignments]);

  const todayPlan = useMemo(() => {
    return planner
      .filter((p) => p.date === todayISO)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [planner, todayISO]);

  const toggleAssignment = (id) => {
    const updated = assignments.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setAssignments(updated);
    saveAssignments(updated);
  };

  const focusPercent = Math.min(
    100,
    Math.round((goals.completedFocusHours / goals.weeklyFocusHours) * 100)
  );

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Welcome back to Classora</h1>
          <p>Here is your academic overview for today.</p>
        </div>
        <Button to="/app/assignments" variant="primary" size="sm">
          <Plus size={16} />
          New assignment
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <span>Pending Assignments</span>
            <span className="stat-icon">
              <CheckCircle2 size={17} />
            </span>
          </div>
          <div className="stat-value">{stats.pending}</div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Today&apos;s Study Blocks</span>
            <span className="stat-icon lavender">
              <Calendar size={17} />
            </span>
          </div>
          <div className="stat-value">{stats.todayTasks}</div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Weekly Focus</span>
            <span className="stat-icon">
              <Clock size={17} />
            </span>
          </div>
          <div className="stat-value">{goals.completedFocusHours}h</div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Completion Rate</span>
            <span className="stat-icon green">
              <TrendingUp size={17} />
            </span>
          </div>
          <div className="stat-value">{stats.completionRate}%</div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Upcoming Assignments */}
        <section className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Upcoming Assignments</h2>
            <Link to="/app/assignments" className="navbar-link" style={{ fontSize: '0.84rem' }}>
              View all <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />
            </Link>
          </div>

          {upcoming.length === 0 ? (
            <div className="empty-state">
              <CheckCircle2 size={28} />
              <h3>All caught up</h3>
              <p>No pending assignments right now.</p>
            </div>
          ) : (
            <div className="item-list">
              {upcoming.map((item) => (
                <div key={item.id} className="task-row">
                  <div className="task-left">
                    <button
                      type="button"
                      className={`check-btn ${item.completed ? 'checked' : ''}`}
                      onClick={() => toggleAssignment(item.id)}
                      aria-label={`Mark ${item.title} as complete`}
                    >
                      {item.completed && <Check size={14} />}
                    </button>
                    <div>
                      <div className="task-title">{item.title}</div>
                      <div className="task-meta">
                        <span>{item.subject}</span>
                        <span>Due {item.dueDate}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`pill ${PRIORITY_CLASS[item.priority] || 'pill-blue'}`}>
                    {item.priority}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section className="panel">
            <div className="panel-header">
              <h2 className="panel-title">Today&apos;s Study Plan</h2>
              <Link to="/app/planner" className="navbar-link" style={{ fontSize: '0.84rem' }}>
                Open planner
              </Link>
            </div>

            {todayPlan.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No study blocks scheduled for today yet.
              </p>
            ) : (
              <div className="item-list">
                {todayPlan.map((block) => (
                  <div key={block.id} className="task-row" style={{ padding: '12px 14px' }}>
                    <div>
                      <div className="task-title" style={{ fontSize: '0.9rem' }}>
                        {block.title}
                      </div>
                      <div className="task-meta">
                        <span>{block.subject}</span>
                        <span>{block.time}</span>
                        <span>{block.duration}</span>
                      </div>
                    </div>
                    <span className="pill pill-lavender">{block.priority}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-header">
              <h2 className="panel-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Target size={18} color="var(--color-primary)" />
                Weekly Focus Goal
              </h2>
              <span className="pill pill-blue">{focusPercent}%</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              {goals.completedFocusHours} of {goals.weeklyFocusHours} hours completed this week.
            </p>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${focusPercent}%` }} />
            </div>
          </section>

          <section className="panel">
            <div className="panel-header">
              <h2 className="panel-title">Quick Actions</h2>
            </div>
            <div className="quick-grid">
              <Link to="/app/planner" className="quick-card">
                <Calendar size={17} color="var(--color-primary)" />
                Schedule block
              </Link>
              <Link to="/app/assignments" className="quick-card">
                <CheckCircle2 size={17} color="var(--color-secondary)" />
                Add assignment
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
