const KEYS = {
  assignments: 'classora_assignments_v1',
  planner: 'classora_planner_v1',
  goals: 'classora_goals_v1'
};

export const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'English Literature',
  'History',
  'General'
];

const todayISO = () => new Date().toISOString().split('T')[0];

const addDaysISO = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

const SEED_ASSIGNMENTS = [
  {
    id: 'asg-1',
    title: 'Physics Lab Report: Projectile Motion',
    subject: 'Physics',
    dueDate: addDaysISO(2),
    priority: 'High',
    description: 'Include data table, error analysis, and velocity-time graph.',
    completed: false
  },
  {
    id: 'asg-2',
    title: 'Calculus Problem Set 5',
    subject: 'Mathematics',
    dueDate: addDaysISO(4),
    priority: 'Medium',
    description: 'Complete integration by parts exercises 1–12.',
    completed: false
  },
  {
    id: 'asg-3',
    title: 'World History Essay Outline',
    subject: 'History',
    dueDate: addDaysISO(6),
    priority: 'Low',
    description: 'Thesis statement plus three primary source citations.',
    completed: true
  }
];

const SEED_PLANNER = [
  {
    id: 'pln-1',
    title: 'Revise Physics Ch. 4',
    subject: 'Physics',
    date: todayISO(),
    time: '16:30',
    duration: '45 min',
    priority: 'High',
    completed: false
  },
  {
    id: 'pln-2',
    title: 'Practice Integration Problems',
    subject: 'Mathematics',
    date: todayISO(),
    time: '18:00',
    duration: '60 min',
    priority: 'Medium',
    completed: false
  },
  {
    id: 'pln-3',
    title: 'Review Chemistry Flashcards',
    subject: 'Chemistry',
    date: addDaysISO(1),
    time: '17:00',
    duration: '30 min',
    priority: 'Medium',
    completed: false
  }
];

const SEED_GOALS = {
  weeklyFocusHours: 10,
  completedFocusHours: 6.5,
  targetAssignments: 5
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getAssignments() {
  const existing = read(KEYS.assignments, null);
  if (existing === null) {
    write(KEYS.assignments, SEED_ASSIGNMENTS);
    return SEED_ASSIGNMENTS;
  }
  return existing;
}

export function saveAssignments(items) {
  write(KEYS.assignments, items);
}

export function getPlannerItems() {
  const existing = read(KEYS.planner, null);
  if (existing === null) {
    write(KEYS.planner, SEED_PLANNER);
    return SEED_PLANNER;
  }
  return existing;
}

export function savePlannerItems(items) {
  write(KEYS.planner, items);
}

export function getGoals() {
  const existing = read(KEYS.goals, null);
  if (existing === null) {
    write(KEYS.goals, SEED_GOALS);
    return SEED_GOALS;
  }
  return existing;
}

export function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
