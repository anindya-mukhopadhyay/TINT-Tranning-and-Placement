import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Award, Video, MapPin, Users, Calendar, CheckCircle2, Clock } from 'lucide-react';

export const StudentTraining = () => {
  const { trainingPrograms } = useAppData();

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Training Programs' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Placement Readiness &amp; Training Programs</h1>
          <p className="page-subtitle">
            Aptitude masterclasses, coding bootcamps, and mock interviews organized by the TPO Skill Cell.
          </p>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 28 }}>
        {trainingPrograms.map((program) => (
          <div key={program.id} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <span className="badge badge-success">Enrolled</span>
                <span className="badge badge-neutral">{program.status}</span>
              </div>

              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-dark-blue)', marginBottom: 6 }}>
                {program.name}
              </h3>

              <div style={{ fontSize: 12, color: 'var(--color-primary)', fontWeight: 600, marginBottom: 8 }}>
                Trainer: {program.trainer} ({program.trainerRole})
              </div>

              <p style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>
                {program.description}
              </p>

              <div style={{
                backgroundColor: 'var(--color-surface-subtle)',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: 11.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 5
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Clock size={13} color="var(--color-text-muted)" />
                  <span>{program.timing}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={13} color="var(--color-text-muted)" />
                  <span>{program.venue}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={13} color="var(--color-success)" />
                  <span>Mandatory Attendance: {program.attendanceRequirement}%</span>
                </div>
              </div>
            </div>

            <div>
              {program.meetingLink && (
                <a
                  href={program.meetingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%', gap: 6 }}
                >
                  <Video size={13} /> Join Virtual Class
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
