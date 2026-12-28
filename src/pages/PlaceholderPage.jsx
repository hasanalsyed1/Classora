import React from 'react';
import { ArrowLeft, Layers } from 'lucide-react';
import Button from '../components/Button';

export default function PlaceholderPage({ title, description, phase }) {
  return (
    <section className="placeholder-section">
      <div className="container">
        <div className="placeholder-card">
          <div
            className="feature-icon"
            style={{ margin: '0 auto 18px', width: '52px', height: '52px' }}
          >
            <Layers size={24} />
          </div>
          <span className="pill pill-lavender" style={{ marginBottom: '12px', display: 'inline-block' }}>
            Scheduled for {phase}
          </span>
          <h1 style={{ fontSize: '1.85rem', marginBottom: '12px' }}>{title}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '26px' }}>
            {description}
          </p>
          <Button to="/" variant="secondary">
            <ArrowLeft size={16} />
            Back to homepage
          </Button>
        </div>
      </div>
    </section>
  );
}
