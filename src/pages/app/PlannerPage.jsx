import React, { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, Check, Plus, Trash2 } from 'lucide-react';
import Button from '../../components/Button';
import {
  SUBJECTS,
  createId,
  getPlannerItems,
  savePlannerItems
} from '../../services/storage';

const todayISO = () => new Date().toISOString().split('T')[0];

function getWeekDays() {
  const days = [];
  const start = new Date();
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push({
      iso: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
      num: d.getDate()
    });
  }
  return days;
}

export default function PlannerPage() {
  const [items, setItems] = useState(getPlannerItems);
  const [view, setView] = useState('week');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    subject: SUBJECTS[0],
    date: todayISO(),
    time: '16:00',
    duration: '45 min',
    priority: 'Medium'
  });

  const weekDays = useMemo(() => getWeekDays(), []);
  const today = todayISO();

  const dailyItems = useMemo(() => {
    return items
      .filter((i) => i.date === today)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [items, today]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const next = [{ id: createId('pln'), ...form, title: form.title.trim(), completed: false }, ...items];
    setItems(next);
    savePlannerItems(next);
    setForm({ ...form, title: '' });
    setShowForm(false);
  };

  const toggleItem = (id) => {
    const next = items.map((i) => (i.id === id ? { ...i, completed: !i.completed } : i));
    setItems(next);
    savePlannerItems(next);
  };

  const deleteItem = (id) => {
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    savePlannerItems(next);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Study Planner</h1>
          <p>Schedule focused study blocks and stay ahead of deadlines.</p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="tabs" role="tablist">
            <button
              type="button"
              className={`tab-btn ${view === 'day' ? 'active' : ''}`}
              onClick={() => setView('day')}
            >
              Today
            </button>
            <button
              type="button"
              className={`tab-btn ${view === 'week' ? 'active' : ''}`}
              onClick={() => setView('week')}
            >
              7-Day Week
            </button>
          </div>

          <Button variant="primary" size="sm" onClick={() => setShowForm((s) => !s)}>
            <Plus size={16} />
            {showForm ? 'Close' : 'Add study block'}
          </Button>
        </div>
      </div>

      {showForm && (
        <form className="panel" style={{ marginBottom: '20px' }} onSubmit={handleAdd}>
          <div className="panel-header">
            <h2 className="panel-title">New Study Block</h2>
          </div>
          <div className="form-grid">
            <div className="field field-full">
              <label htmlFor="plan-title">Title</label>
              <input
                id="plan-title"
                className="input"
                placeholder="e.g. Revise Biology Chapter 3"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="plan-subject">Subject</label>
              <select
                id="plan-subject"
                className="select"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              >
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="plan-priority">Priority</label>
              <select
                id="plan-priority"
                className="select"
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="plan-date">Date</label>
              <input
                id="plan-date"
                type="date"
                className="input"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="plan-time">Start Time</label>
              <input
                id="plan-time"
                type="time"
                className="input"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
            <Button variant="secondary" size="sm" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save block
            </Button>
          </div>
        </form>
      )}

      {view === 'week' ? (
        <div className="planner-week">
          {weekDays.map((day) => {
            const dayItems = items
              .filter((i) => i.date === day.iso)
              .sort((a, b) => a.time.localeCompare(b.time));

            return (
              <div key={day.iso} className={`day-col ${day.iso === today ? 'today' : ''}`}>
                <div className="day-col-header">
                  <span>{day.label}</span>
                  <span className={day.iso === today ? 'pill pill-blue' : ''}>{day.num}</span>
                </div>

                {dayItems.length === 0 ? (
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Free day
                  </span>
                ) : (
                  dayItems.map((block) => (
                    <div
                      key={block.id}
                      className={`plan-chip ${block.completed ? 'done' : ''}`}
                      onClick={() => toggleItem(block.id)}
                      style={{ cursor: 'pointer' }}
                      title="Click to toggle complete"
                    >
                      <div className="plan-chip-title">{block.title}</div>
                      <div className="plan-chip-time">
                        {block.time} · {block.subject}
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <section className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Today ({today})</h2>
          </div>

          {dailyItems.length === 0 ? (
            <div className="empty-state">
              <CalendarIcon size={28} />
              <h3>Nothing scheduled today</h3>
              <p>Add a study block to plan your session.</p>
            </div>
          ) : (
            <div className="item-list">
              {dailyItems.map((block) => (
                <div key={block.id} className={`task-row ${block.completed ? 'done' : ''}`}>
                  <div className="task-left">
                    <button
                      type="button"
                      className={`check-btn ${block.completed ? 'checked' : ''}`}
                      onClick={() => toggleItem(block.id)}
                      aria-label={`Mark ${block.title} complete`}
                    >
                      {block.completed && <Check size={14} />}
                    </button>
                    <div>
                      <div className="task-title">{block.title}</div>
                      <div className="task-meta">
                        <span>{block.subject}</span>
                        <span>{block.time}</span>
                        <span>{block.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="task-actions">
                    <span className="pill pill-lavender">{block.priority}</span>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => deleteItem(block.id)}
                      aria-label={`Delete ${block.title}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}
