import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { Search, Briefcase, Users, Mail, Award, ArrowRight, X } from 'lucide-react';

export const GlobalSearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { students, opportunities, companies, mailbox, trainingPrograms } = useAppData();
  const { currentRole } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredOpportunities = q
    ? opportunities.filter(o => o.companyName.toLowerCase().includes(q) || o.jobRole.toLowerCase().includes(q))
    : opportunities.slice(0, 3);

  const filteredStudents = q
    ? students.filter(s => s.name.toLowerCase().includes(q) || s.department.toLowerCase().includes(q) || s.rollNo.includes(q))
    : students.slice(0, 3);

  const filteredMail = q
    ? mailbox.filter(m => m.subject.toLowerCase().includes(q) || m.sender.toLowerCase().includes(q))
    : [];

  const handleSelect = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth: 620, padding: 0, overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 18px',
          borderBottom: '1px solid var(--color-border)'
        }}>
          <Search size={18} color="var(--color-primary)" />
          <input
            type="text"
            placeholder="Type to search students, jobs, drives, messages..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: 14,
              fontFamily: 'inherit',
              backgroundColor: 'transparent',
              color: 'var(--color-text-primary)'
            }}
          />
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div style={{ maxHeight: 420, overflowY: 'auto', padding: '12px 14px' }}>
          {/* Opportunities Section */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Briefcase size={12} /> Opportunities & Companies
            </div>
            {filteredOpportunities.length === 0 ? (
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)', padding: '4px 8px' }}>No matches found</div>
            ) : (
              filteredOpportunities.map(opp => (
                <div
                  key={opp.id}
                  onClick={() => handleSelect(currentRole === 'student' ? `/student/opportunities/${opp.id}` : '/tpo/opportunities')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    transition: 'background var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-surface-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-text-primary)' }}>{opp.companyName}</span>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: 12, marginLeft: 8 }}>{opp.jobRole}</span>
                  </div>
                  <span className="badge badge-primary">{opp.ctc}</span>
                </div>
              ))
            )}
          </div>

          {/* Students Section (Visible for Staff / Admin / TPO / HOD) */}
          {currentRole !== 'student' && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={12} /> Students
              </div>
              {filteredStudents.map(stu => (
                <div
                  key={stu.id}
                  onClick={() => handleSelect('/tpo/students')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-surface-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{stu.name}</span>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: 12, marginLeft: 8 }}>{stu.department} • CGPA {stu.cgpa}</span>
                  </div>
                  <span className="badge badge-success">{stu.placementStatus}</span>
                </div>
              ))}
            </div>
          )}

          {/* Quick Navigation Links */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 6 }}>
              Quick Navigation
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handleSelect(currentRole === 'student' ? '/student/applications' : '/tpo/applications')}
                style={{ justifyContent: 'flex-start' }}
              >
                <ArrowRight size={12} /> Applications Tracker
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handleSelect(currentRole === 'student' ? '/student/mailbox' : '/tpo/mailbox')}
                style={{ justifyContent: 'flex-start' }}
              >
                <Mail size={12} /> Institutional Mailbox
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handleSelect(currentRole === 'student' ? '/student/calendar' : '/tpo/drives')}
                style={{ justifyContent: 'flex-start' }}
              >
                <ArrowRight size={12} /> Placement Drives Calendar
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handleSelect(currentRole === 'student' ? '/student/training' : '/tpo/training')}
                style={{ justifyContent: 'flex-start' }}
              >
                <Award size={12} /> Training Programs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
