import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ApplicationTimeline } from '../../components/student/ApplicationTimeline';
import { EmptyState } from '../../components/common/EmptyState';
import {
  Layers,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  ExternalLink,
  MessageSquare,
  Building2,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const StudentApplications = () => {
  const { applications, students } = useAppData();
  const student = students.find(s => s.id === 'STU-2021-001') || students[0] || {};

  const studentApps = applications.filter(a => a.studentId === student.id);
  const [selectedAppId, setSelectedAppId] = useState(studentApps[0]?.id || null);

  const activeApp = studentApps.find(a => a.id === selectedAppId) || studentApps[0];

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Application Tracker' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Application Management &amp; Recruitment Tracker</h1>
          <p className="page-subtitle">
            Track multi-round recruitment progress, assessment schedules, and official TPO remarks.
          </p>
        </div>
        <Link to="/student/opportunities" className="btn btn-primary btn-sm">
          Browse More Drives
        </Link>
      </div>

      {studentApps.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No Active Applications"
          description="You haven't applied to any campus recruitment drives yet. Browse open opportunities to apply."
          actionLabel="View Opportunities"
          onAction={() => window.location.href = '/student/opportunities'}
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 20 }}>
          {/* Applications Master List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              Applied Opportunities ({studentApps.length})
            </div>

            {studentApps.map((app) => (
              <div
                key={app.id}
                className="card"
                onClick={() => setSelectedAppId(app.id)}
                style={{
                  padding: 16,
                  cursor: 'pointer',
                  border: selectedAppId === app.id ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                  backgroundColor: selectedAppId === app.id ? 'var(--color-primary-light)' : 'var(--color-surface)',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-dark-blue)' }}>
                    {app.companyName}
                  </span>
                  <StatusBadge status={app.status} />
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--color-text-primary)' }}>
                  {app.jobRole}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, fontSize: 11.5, color: 'var(--color-text-muted)' }}>
                  <span>Applied: {app.appliedDate}</span>
                  <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{app.currentRound}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Application Detail & Recruitment Timeline Stepper */}
          {activeApp && (
            <div className="card" style={{ padding: 24 }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-subtle)', paddingBottom: 16, marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: 'var(--color-dark-blue)' }}>
                      {activeApp.companyName}
                    </h2>
                    <StatusBadge status={activeApp.status} />
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 4 }}>
                    Role: <strong>{activeApp.jobRole}</strong> • Applied on {activeApp.appliedDate}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Current Stage</div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--color-primary)' }}>{activeApp.currentRound}</div>
                </div>
              </div>

              {/* Recruitment Timeline Stepper */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 10 }}>
                  Recruitment Process Timeline
                </div>
                <ApplicationTimeline history={activeApp.history} currentStatus={activeApp.status} />
              </div>

              {/* Next Scheduled Interview Box */}
              {activeApp.nextInterview && (
                <div style={{
                  padding: '14px 18px',
                  backgroundColor: 'var(--color-surface-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                  marginBottom: 20
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <Calendar size={15} color="var(--color-primary)" />
                    <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                      Upcoming Session / Interview
                    </span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-dark-blue)' }}>
                    {activeApp.nextInterview}
                  </div>
                  {activeApp.nextInterview.includes('Teams') && (
                    <a
                      href="https://teams.microsoft.com"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: 10, display: 'inline-flex' }}
                    >
                      <ExternalLink size={13} /> Open Virtual Meeting Link
                    </a>
                  )}
                </div>
              )}

              {/* TPO Official Remarks */}
              <div style={{
                padding: '14px 18px',
                backgroundColor: 'var(--color-primary-light)',
                borderRadius: 'var(--radius-sm)',
                borderLeft: '4px solid var(--color-primary)',
                marginBottom: 20
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <MessageSquare size={14} color="var(--color-primary)" />
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary)' }}>
                    Official TPO Placement Cell Remarks
                  </span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--color-text-primary)', margin: 0, lineHeight: 1.5 }}>
                  {activeApp.tpoRemarks || 'No additional remarks from TPO officer.'}
                </p>
              </div>

              {/* Detailed Stage History Logs */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 10 }}>
                  Detailed Stage History
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(activeApp.history || []).map((h, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        fontSize: 12.5
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 600 }}>{h.round}</span>
                        <div style={{ fontSize: 11.5, color: 'var(--color-text-secondary)', marginTop: 2 }}>{h.note}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span className="badge badge-success">{h.status}</span>
                        <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>{h.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
