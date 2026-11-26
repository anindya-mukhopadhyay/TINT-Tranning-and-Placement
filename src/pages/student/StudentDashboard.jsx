import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import {
  Briefcase,
  Layers,
  Calendar,
  Award,
  CheckCircle2,
  Mail,
  ArrowRight,
  Clock,
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { ProfileCompletionCard } from '../../components/student/ProfileCompletionCard';
import { OpportunityCard } from '../../components/student/OpportunityCard';
import { StatusBadge } from '../../components/common/StatusBadge';

export const StudentDashboard = () => {
  const { currentUser } = useAuth();
  const {
    students,
    opportunities,
    applications,
    trainingPrograms,
    studentAttendance,
    mailbox,
    notifications
  } = useAppData();
  const navigate = useNavigate();

  const student = students.find(s => s.id === 'STU-2021-001') || students[0] || {};
  const studentApps = applications.filter(a => a.studentId === student.id);
  const unreadMails = mailbox.filter(m => m.unread && (m.to === student.email || m.recipientRole === 'student'));
  const activeOpportunities = opportunities.filter(o => o.status === 'Published');

  const shortlistedApps = studentApps.filter(a => a.status === 'Shortlisted' || a.status === 'Interview Scheduled');
  const selectedApps = studentApps.filter(a => a.status === 'Selected');

  return (
    <div>
      {/* Welcome Banner */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 className="page-title" style={{ fontSize: '1.4rem' }}>
              Welcome back, {student.name}!
            </h1>
            <p className="page-subtitle">
              {student.department} • Roll No: {student.rollNo} • Current CGPA: {student.cgpa} • Batch 2025
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/student/opportunities" className="btn btn-primary btn-sm">
              <Briefcase size={14} /> Browse Opportunities
            </Link>
            <Link to="/student/applications" className="btn btn-secondary btn-sm">
              <Layers size={14} /> My Applications ({studentApps.length})
            </Link>
          </div>
        </div>
      </div>

      {/* Profile Completion Header Banner */}
      <ProfileCompletionCard student={student} />

      {/* KPI Cards Row (CRUPT Compact Style) */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Placement Status"
          value={student.placementStatus || 'Eligible'}
          subtext={student.placedCompany || 'Active in 3 recruitment drives'}
          icon={CheckCircle2}
          accentColor="var(--color-success)"
          onClick={() => navigate('/student/applications')}
        />
        <StatCard
          title="Applied Opportunities"
          value={studentApps.length}
          subtext={`${shortlistedApps.length} shortlisted for rounds`}
          icon={Layers}
          trend="up"
          trendValue="+1 this week"
          accentColor="var(--color-primary)"
          onClick={() => navigate('/student/applications')}
        />
        <StatCard
          title="Active Drives"
          value={activeOpportunities.length}
          subtext="Eligible for Tier-1 & Mass drives"
          icon={Briefcase}
          accentColor="var(--color-dark-blue)"
          onClick={() => navigate('/student/opportunities')}
        />
        <StatCard
          title="Training Attendance"
          value={`${studentAttendance.overallPercentage || 88.4}%`}
          subtext="Above 85% placement threshold"
          icon={Award}
          trend="up"
          trendValue="Good"
          accentColor="var(--color-purple)"
          onClick={() => navigate('/student/attendance')}
        />
      </div>

      {/* Two Column Grid */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Left: Active Applications & Next Interview */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              <Clock size={16} color="var(--color-primary)" /> Next Scheduled Interview
            </span>
            <Link to="/student/applications" style={{ fontSize: 12, fontWeight: 600 }}>
              View All Tracker →
            </Link>
          </div>
          <div className="card-body">
            <div style={{
              padding: 16,
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-surface-subtle)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="badge badge-primary">Technical Round 2</span>
                <span style={{ fontSize: 12, color: 'var(--color-primary)', fontWeight: 600 }}>
                  Dec 4, 10:30 AM
                </span>
              </div>
              <h4 style={{ fontSize: 15, fontWeight: 700, margin: 0, color: 'var(--color-dark-blue)' }}>
                Microsoft India — Software Engineer
              </h4>
              <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
                Interviewer: Azure Principal Architect. Focus on Operating Systems, Virtual Memory, and Distributed Cache.
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <a
                  href="https://teams.microsoft.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={13} /> Join Interview Link
                </a>
                <Link to="/student/mailbox" className="btn btn-secondary btn-sm">
                  View TPO Instructions
                </Link>
              </div>
            </div>

            {/* Other Application Statuses */}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 8 }}>
                Recent Application Updates
              </div>
              {studentApps.map(app => (
                <div
                  key={app.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    borderBottom: '1px solid var(--color-border-subtle)',
                    fontSize: 12.5
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{app.companyName}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{app.currentRound}</div>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Unread TPO Messages & Training Classes */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              <Mail size={16} color="var(--color-primary)" /> Institutional Mailbox Updates
            </span>
            <Link to="/student/mailbox" style={{ fontSize: 12, fontWeight: 600 }}>
              Open Mailbox ({unreadMails.length} unread) →
            </Link>
          </div>
          <div className="card-body" style={{ padding: '8px 18px' }}>
            {mailbox.slice(0, 3).map(m => (
              <Link
                key={m.id}
                to="/student/mailbox"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                  padding: '10px 0',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  color: 'inherit'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, fontWeight: m.unread ? 700 : 500, color: 'var(--color-text-primary)' }}>
                    {m.sender}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{m.date}</span>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: m.unread ? 600 : 400, color: m.unread ? 'var(--color-primary)' : 'inherit', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {m.subject}
                </div>
              </Link>
            ))}

            <div style={{ marginTop: 14, paddingTop: 10 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 8 }}>
                Upcoming Training Classes
              </div>
              {trainingPrograms.slice(0, 2).map(p => (
                <div
                  key={p.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom: '1px solid var(--color-border-subtle)',
                    fontSize: 12
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{p.timing} • {p.venue}</div>
                  </div>
                  <Link to="/student/training" className="btn btn-ghost btn-sm" style={{ padding: '2px 8px' }}>
                    View Link
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Featured Placement Opportunities Grid */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-dark-blue)' }}>
              Top Approved Opportunities For You
            </h3>
            <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              Curated opportunities matched against your department and CGPA
            </p>
          </div>
          <Link to="/student/opportunities" className="btn btn-secondary btn-sm">
            View All ({opportunities.length}) <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid-3">
          {opportunities.slice(0, 3).map(opp => (
            <OpportunityCard
              key={opp.id}
              opportunity={opp}
              student={student}
              isApplied={studentApps.some(a => a.opportunityId === opp.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
