import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  LayoutDashboard,
  LineChart,
  ShieldCheck,
  Sparkles,
  Timer
} from 'lucide-react';
import Button from '../components/Button';

const FEATURES = [
  {
    icon: Calendar,
    title: 'Smart Study Planner',
    description:
      'Organise daily tasks, weekly schedules, and monthly exam timelines with priorities and deadlines.',
    accent: 'blue'
  },
  {
    icon: CheckCircle2,
    title: 'Assignment Tracking',
    description:
      'Keep every homework task, project, and submission sorted by subject, status, and due date.',
    accent: 'lavender'
  },
  {
    icon: FileText,
    title: 'Structured Notes',
    description:
      'Write, categorise, favourite, and search subject notes in one distraction-free workspace.',
    accent: 'blue'
  },
  {
    icon: Layers,
    title: 'Flashcards & Quizzes',
    description:
      'Build revision decks, shuffle cards, mark mastery, and test recall before examinations.',
    accent: 'lavender'
  },
  {
    icon: Timer,
    title: 'Focus Sessions',
    description:
      'Run custom Pomodoro study blocks linked to your subjects and review daily focus history.',
    accent: 'blue'
  },
  {
    icon: LineChart,
    title: 'Grade Tracking',
    description:
      'Calculate weighted grades, monitor semester progress, and spot subjects that need attention.',
    accent: 'lavender'
  }
];

const BENEFITS = [
  {
    number: '01',
    title: 'One calm workspace instead of six apps',
    description:
      'Replace scattered spreadsheets, sticky notes, and disconnected calendars with a single academic hub.'
  },
  {
    number: '02',
    title: 'Designed for real student routines',
    description:
      'From weekly school timetables to weighted exams, every workflow reflects how students actually study.'
  },
  {
    number: '03',
    title: 'Privacy-first architecture',
    description:
      'Your academic records belong strictly to your account, with server-side validation and data controls.'
  }
];

const PRICING = [
  {
    tier: 'Free',
    price: 'QAR 0',
    period: '/month',
    desc: 'Essential tools to organise your school day and assignments.',
    items: [
      'Basic dashboard',
      'Limited planner',
      'Assignment tracking',
      'Basic notes & focus timer'
    ],
    cta: 'Start free',
    variant: 'secondary',
    popular: false
  },
  {
    tier: 'Plus',
    price: 'QAR 49',
    period: '/month',
    desc: 'Full planning, revision decks, and grade tracking.',
    items: [
      'Everything in Free',
      'Full daily, weekly & monthly planner',
      'Expanded notes & flashcards',
      'Grade calculator & progress stats'
    ],
    cta: 'Choose Plus',
    variant: 'secondary',
    popular: false
  },
  {
    tier: 'Pro',
    price: 'QAR 99',
    period: '/month',
    desc: 'Added AI study assistance and deeper analytics.',
    items: [
      'Everything in Plus',
      'AI study assistant (with limits)',
      'Advanced analytics',
      'Revision tools & premium templates'
    ],
    cta: 'Choose Pro',
    variant: 'primary',
    popular: true
  },
  {
    tier: 'Ultimate',
    price: 'QAR 149',
    period: '/month',
    desc: 'Full resource library and highest AI usage allowance.',
    items: [
      'Everything in Pro',
      'Higher AI usage allowance',
      'Full resource library',
      'Advanced reports & priority features'
    ],
    cta: 'Choose Ultimate',
    variant: 'secondary',
    popular: false
  }
];

const FAQS = [
  {
    q: 'Is Classora built for high school or university students?',
    a: 'Both. Subjects, timetables, weighted grading, and assignment tracking are flexible enough for school terms or university semesters.'
  },
  {
    q: 'Can I start using Classora for free?',
    a: 'Yes. The Free plan covers the dashboard, core planner, assignment tracking, basic notes, and the focus timer.'
  },
  {
    q: 'Are the paid subscription prices final?',
    a: 'The QAR pricing shown is proposed and configurable. Live billing will only be enabled after a payment provider is integrated and verified.'
  },
  {
    q: 'Does Classora work on phones and tablets?',
    a: 'Yes. Every layout is built responsively so you can review timetables, tasks, and notes across desktop, tablet, and mobile.'
  }
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="badge">
              <Sparkles size={14} />
              All-in-one academic workspace
            </div>

            <h1 className="hero-title">
              Study smarter.{' '}
              <span className="hero-title-accent">Stay ahead.</span>
            </h1>

            <p className="hero-subtitle">
              Classora brings your assignments, planner, notes, flashcards,
              timetable, focus timer, and grade tracking together in one calm,
              modern student platform.
            </p>

            <div className="hero-actions">
              <Button to="/signup" variant="primary" size="lg">
                Create free account
                <ArrowRight size={18} />
              </Button>
              <Button to="/features" variant="secondary" size="lg">
                Explore features
              </Button>
            </div>

            <div className="hero-meta">
              <span className="hero-meta-item">
                <ShieldCheck size={15} />
                Private student workspaces
              </span>
              <span className="hero-meta-item">
                <GraduationCap size={15} />
                Built for desktop, tablet &amp; mobile
              </span>
            </div>
          </div>

          {/* Product Dashboard Preview */}
          <div className="preview-wrapper" aria-label="Classora dashboard preview">
            <div className="preview-topbar">
              <div className="preview-dots">
                <span className="preview-dot" />
                <span className="preview-dot" />
                <span className="preview-dot" />
              </div>
              <span className="preview-url">app.classora.local / dashboard</span>
              <span style={{ width: '36px' }} />
            </div>

            <div className="preview-body">
              <aside className="preview-sidebar">
                <div className="preview-nav-item active">
                  <LayoutDashboard size={16} /> Dashboard
                </div>
                <div className="preview-nav-item">
                  <Calendar size={16} /> Planner
                </div>
                <div className="preview-nav-item">
                  <CheckCircle2 size={16} /> Assignments
                </div>
                <div className="preview-nav-item">
                  <BookOpen size={16} /> Notes
                </div>
                <div className="preview-nav-item">
                  <Layers size={16} /> Flashcards
                </div>
                <div className="preview-nav-item">
                  <Clock size={16} /> Focus Timer
                </div>
              </aside>

              <div className="preview-main">
                <div className="preview-header">
                  <div>
                    <h3>Academic Overview</h3>
                    <p>Sample preview of your daily Classora workspace</p>
                  </div>
                  <span className="pill pill-blue">Term 2</span>
                </div>

                <div className="preview-stats">
                  <div className="preview-stat-card">
                    <div className="preview-stat-label">Tasks Due This Week</div>
                    <div className="preview-stat-value">4</div>
                  </div>
                  <div className="preview-stat-card">
                    <div className="preview-stat-label">Focus Time (Week)</div>
                    <div className="preview-stat-value">6h 40m</div>
                  </div>
                  <div className="preview-stat-card">
                    <div className="preview-stat-label">Flashcards Mastered</div>
                    <div className="preview-stat-value">78%</div>
                  </div>
                </div>

                <div className="preview-grid">
                  <div className="preview-panel">
                    <div className="preview-panel-title">
                      <span>Upcoming Assignments</span>
                      <span className="pill pill-lavender">Sorted by due date</span>
                    </div>
                    <div className="preview-task">
                      <span>Physics Lab Report</span>
                      <span className="pill pill-blue">High</span>
                    </div>
                    <div className="preview-task">
                      <span>Calculus Problem Set 5</span>
                      <span className="pill pill-lavender">Medium</span>
                    </div>
                    <div className="preview-task">
                      <span>World History Essay Outline</span>
                      <span className="pill pill-green">Ready</span>
                    </div>
                  </div>

                  <div className="preview-panel">
                    <div className="preview-panel-title">
                      <span>Next Exam</span>
                    </div>
                    <p style={{ fontWeight: 700, marginBottom: '4px' }}>
                      Organic Chemistry
                    </p>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                      Chapter 4–6 Revision Deck
                    </p>
                    <span className="pill pill-blue">42 cards to review</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Features</div>
            <h2 className="section-title">Everything you need for the term</h2>
            <p className="section-subtitle">
              Focused modules that work together so planning, note-taking, and
              exam revision never fall out of sync.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map(({ icon: Icon, title, description, accent }) => (
              <article key={title} className="feature-card">
                <div className={`feature-icon ${accent === 'lavender' ? 'lavender' : ''}`}>
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Why Classora</div>
            <h2 className="section-title">Built for clarity, not clutter</h2>
          </div>

          <div className="benefits-grid">
            {BENEFITS.map((item) => (
              <div key={item.number} className="benefit-item">
                <span className="benefit-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Pricing</div>
            <h2 className="section-title">Simple plans for every stage</h2>
            <p className="section-subtitle">
              Start with the Free plan and scale up when you need full revision
              tools, analytics, or AI study assistance.
            </p>
          </div>

          <div className="pricing-grid">
            {PRICING.map((plan) => (
              <div
                key={plan.tier}
                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
              >
                {plan.popular && <span className="pricing-badge">Recommended</span>}
                <div className="pricing-tier">{plan.tier}</div>
                <div className="pricing-price">
                  <span className="pricing-amount">{plan.price}</span>
                  <span className="pricing-period">{plan.period}</span>
                </div>
                <p className="pricing-desc">{plan.desc}</p>
                <ul className="pricing-list">
                  {plan.items.map((item) => (
                    <li key={item}>
                      <Check size={16} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button to="/signup" variant={plan.variant} fullWidth>
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>

          <p className="pricing-note">
            Proposed pricing in QAR. Billing integration is configured in a later phase and is not active yet.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">FAQ</div>
            <h2 className="section-title">Frequently asked questions</h2>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-banner">
            <h2>Ready to organise your academic life?</h2>
            <p>
              Set up your Classora workspace and keep assignments, notes,
              revision decks, and exam plans in one place.
            </p>
            <Button to="/signup" variant="secondary" size="lg">
              Get started with Classora
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
