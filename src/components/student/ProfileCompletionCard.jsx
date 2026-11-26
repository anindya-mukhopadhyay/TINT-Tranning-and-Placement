import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export const ProfileCompletionCard = ({ student, onCompleteClick }) => {
  const percentage = student.profileCompletion || 85;

  const missingItems = [];
  if (!student.portfolio) missingItems.push({ label: 'Add Portfolio Website', path: '/student/profile' });
  if (!student.primaryResumeId) missingItems.push({ label: 'Set Primary Resume', path: '/student/resume' });
  if ((student.skills || []).length < 5) missingItems.push({ label: 'Add 5+ Technical Skills', path: '/student/profile' });

  return (
    <div className="completion-banner">
      <div className="completion-info" style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <h3 style={{ margin: 0 }}>Student Profile Strength: {percentage}%</h3>
          <span className="badge" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF', fontSize: 11 }}>
            {percentage >= 90 ? 'High Readiness' : 'Action Required'}
          </span>
        </div>
        <p style={{ marginTop: 4, marginBottom: 12 }}>
          {percentage >= 90
            ? 'Your profile meets all major institutional requirements for automated drive shortlisting.'
            : 'Complete the remaining profile sections and verify documents to qualify for Tier-1 recruitment drives.'}
        </p>

        <div style={{ width: '100%', maxWidth: 480 }}>
          <div className="progress-bar-container" style={{ backgroundColor: 'rgba(255, 255, 255, 0.25)', height: 7 }}>
            <div
              className="progress-bar-fill"
              style={{
                width: `${percentage}%`,
                backgroundColor: percentage >= 90 ? '#4ADE80' : '#FBBF24'
              }}
            />
          </div>
        </div>

        {missingItems.length > 0 && (
          <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
            {missingItems.map((item, idx) => (
              <Link
                key={idx}
                to={item.path}
                style={{
                  fontSize: 11.5,
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  padding: '3px 10px',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}
              >
                <span>+ {item.label}</span>
                <ArrowRight size={10} />
              </Link>
            ))}
          </div>
        )}
      </div>

      <div>
        <Link
          to="/student/profile"
          className="btn"
          style={{
            backgroundColor: '#FFFFFF',
            color: 'var(--color-primary)',
            fontWeight: 600,
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}
        >
          Edit Profile
        </Link>
      </div>
    </div>
  );
};
