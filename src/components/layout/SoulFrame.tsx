import type { ReactNode } from 'react';
import './SoulFrame.css';

interface SoulFrameProps {
  children: ReactNode;
}

export default function SoulFrame({ children }: SoulFrameProps) {
  return (
    <div className="soul-frame">
      {/* Ember particles */}
      <div className="ember-particles">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="ember"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="soul-content">
        {children}
      </div>

      {/* Footer */}
      <footer className="soul-footer">
        <p>DS3TI - Dark Souls 3 Temperament Index</p>
      </footer>
    </div>
  );
}
