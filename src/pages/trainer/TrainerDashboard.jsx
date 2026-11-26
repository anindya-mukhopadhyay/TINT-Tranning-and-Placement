import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatCard } from '../../components/common/StatCard';
import { useAppData } from '../../context/AppDataContext';
import { Award, CheckSquare, Calendar, Users, Video, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TrainerDashboard = () => {
  const { trainingPrograms } = useAppData();

  return (
    <div>
      <Breadcrumb items={[{ label: 'Trainer Console', path: '/trainer/dashboard' }, { label: 'Trainer Dashboard' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Technical Instructor Console</h1>
          <p className="page-subtitle">
            Vikramaditya Roy • Senior DSA &amp; Coding Instructor • TPO Skill Development Cell
          </p>
        </div>
        <Link to="/trainer/attendance" className="btn btn-primary btn-sm">
          <CheckSquare size={14} /> Mark Live Attendance
        </Link>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <StatCard
          title="Assigned Programs"
          value="2 Programs"
          subtext="Advanced DSA & LeetCode Sprint"
          icon={Award}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Enrolled Students"
          value="120 Candidates"
          subtext="Batch 2025 Tier-1 Aspirants"
          icon={Users}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Average Attendance"
          value="88.4%"
          subtext="Above institutional threshold"
          icon={CheckSquare}
          accentColor="var(--color-purple)"
        />
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <Calendar size={16} color="var(--color-primary)" /> My Scheduled Classes
          </span>
          <Link to="/trainer/attendance" style={{ fontSize: 12 }}>Open Attendance Marker →</Link>
        </div>
        <div className="card-body" style={{ padding: '8px 18px' }}>
          {trainingPrograms.map(p => (
            <div
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 0',
                borderBottom: '1px solid var(--color-border-subtle)',
                fontSize: 12.5
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: 'var(--color-dark-blue)' }}>{p.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  Timing: {p.timing} • Venue: {p.venue}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a
                  href={p.meetingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Video size={13} /> Join Virtual Class
                </a>
                <Link to="/trainer/attendance" className="btn btn-primary btn-sm">
                  Take Attendance
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
