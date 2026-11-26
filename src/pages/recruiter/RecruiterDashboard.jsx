import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useAppData } from '../../context/AppDataContext';
import { Building2, Send, Layers, Users, Plus, CheckCircle2, Mail, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RecruiterDashboard = () => {
  const { corridorSubmissions, opportunities } = useAppData();

  const myCompany = 'Microsoft India';
  const mySubmissions = corridorSubmissions.filter(c => c.companyName.includes('Microsoft') || c.companyName.includes('Adobe'));

  return (
    <div>
      <Breadcrumb items={[{ label: 'Recruiter Portal', path: '/recruiter/dashboard' }, { label: 'Corporate Dashboard' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Company Connect &amp; Campus Recruitment Corridor</h1>
          <p className="page-subtitle">
            Priya Nambiar • University Relations Lead • Microsoft India &amp; TINT Placement Cell
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/recruiter/submit-opportunity" className="btn btn-primary btn-sm">
            <Plus size={14} /> Submit New Opportunity
          </Link>
          <Link to="/recruiter/mailbox" className="btn btn-secondary btn-sm">
            <Mail size={14} /> Message TPO
          </Link>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Active On-Campus Openings"
          value="1 Active"
          subtext="Software Engineer (28.0 LPA)"
          icon={Building2}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Applicant Pool"
          value="74 Candidates"
          subtext="All verified B.Tech CSE/IT/ECE"
          icon={Users}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Shortlisted for Rounds"
          value="14 Selected"
          subtext="Cleared Online Codility Test"
          icon={CheckCircle2}
          accentColor="var(--color-dark-blue)"
        />
        <StatCard
          title="Corridor Status"
          value="Verified Tier-1"
          subtext="Direct institutional access"
          icon={Layers}
          accentColor="var(--color-purple)"
        />
      </div>

      {/* Opportunity Corridor Submission Tracker */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <span className="card-title">
            <Send size={16} color="var(--color-primary)" /> Submitted Opportunity Proposals Status
          </span>
          <Link to="/recruiter/submit-opportunity" style={{ fontSize: 12 }}>+ Submit Another Role</Link>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Proposed Role</th>
                <th>Package CTC</th>
                <th>Target Disciplines</th>
                <th>Submitted On</th>
                <th>TPO Review Status</th>
                <th>TPO Remarks</th>
              </tr>
            </thead>
            <tbody>
              {corridorSubmissions.map(sub => (
                <tr key={sub.id}>
                  <td style={{ fontWeight: 600 }}>{sub.role}</td>
                  <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{sub.ctc}</td>
                  <td>{(sub.eligibleBranches || []).join(', ')}</td>
                  <td>{sub.submissionDate}</td>
                  <td><StatusBadge status={sub.status} /></td>
                  <td style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                    {sub.tpoRemarks || 'Under institutional review.'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
