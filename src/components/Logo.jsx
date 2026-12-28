import React from 'react';
import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ showTagline = false, to = '/' }) {
  return (
    <Link to={to} className="classora-logo" aria-label="Classora home">
      <span className="classora-logo-mark" aria-hidden="true">
        <GraduationCap size={20} strokeWidth={2.2} />
      </span>
      <span className="classora-logo-text">
        <span className="classora-logo-name">CLASSORA</span>
        {showTagline && (
          <span className="classora-logo-tagline">Study smarter. Stay ahead.</span>
        )}
      </span>
    </Link>
  );
}
