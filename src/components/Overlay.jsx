import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Overlay = () => {
  return (
    <div className="overlay">
      <div className="header">
        <div className="name-tag">
          KOUSHIK VENKAT SAI NAREPALEM
          <div style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-secondary)' }}>
            Computer Science & Engineering Student
          </div>
        </div>
        <div className="contact-info glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Mail size={14} className="accent-text" /> koushiknarepalem357@gmail.com
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Phone size={14} className="accent-text" /> +91 7093781935
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={14} className="accent-text" /> Krishna, India (521136)
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', top: '50%', left: '2rem', transform: 'translateY(-50%)', maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="glass-panel">
          <h2 style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>OBJECTIVE</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Second-year CSE student seeking an internship to gain real-world experience and enhance technical and professional skills.
          </p>
        </div>
        <div className="glass-panel">
          <h2 style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>INTERESTS</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {['Reading', 'Cricket', 'Kabaddi', 'Music'].map(item => (
              <span key={item} style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="footer">
        <div className="instruction">
          DRAG TO ROTATE • SCROLL TO ZOOM • HOVER PANELS TO FOCUS
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', pointerEvents: 'auto' }}>
          <button className="glass-panel" style={{ color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ExternalLink size={16} /> VIEW FULL RESUME
          </button>
        </div>

        <div className="glass-panel" style={{ padding: '0.75rem 1.25rem', display: 'flex', gap: '1.5rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>LOCATION</div>
            <div style={{ fontSize: '0.8rem' }}>AP, INDIA</div>
          </div>
          <div style={{ width: '1px', background: 'var(--glass-border)' }}></div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>STATUS</div>
            <div className="accent-text" style={{ fontSize: '0.8rem', fontWeight: 600 }}>READY TO WORK</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overlay;
