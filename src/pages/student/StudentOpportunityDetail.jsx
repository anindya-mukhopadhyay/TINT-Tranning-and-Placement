import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EligibilityCard } from '../../components/student/EligibilityCard';
import { evaluateEligibility } from '../../services/storageService';
import {
  Building2,
  MapPin,
  Calendar,
  Clock,
  DollarSign,
  Users,
  CheckCircle2,
  Bookmark,
  Download,
  Send,
  Layers,
  ArrowLeft,
  Briefcase,
  AlertCircle
} from 'lucide-react';

export const StudentOpportunityDetail = () => {
  const { id } = useParams();
  const { opportunities, students, applications, storage, refreshData } = useAppData();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const opportunity = opportunities.find(o => o.id === id) || opportunities[0];
  const student = students.find(s => s.id === 'STU-2021-001') || students[0] || {};

  const isApplied = applications.some(a => a.studentId === student.id && a.opportunityId === opportunity?.id);
  const { isEligible } = evaluateEligibility(student, opportunity);

  const [applying, setApplying] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  if (!opportunity) {
    return (
      <div>
        <Breadcrumb items={[{ label: 'Opportunities', path: '/student/opportunities' }, { label: 'Not Found' }]} />
        <div style={{ padding: 40, textAlign: 'center' }}>Opportunity not found.</div>
      </div>
    );
  }

  const handleApply = () => {
    setApplying(true);
    setTimeout(() => {
      const res = storage.applyForOpportunity(student, opportunity);
      refreshData();
      setApplying(false);
      setConfirmModalOpen(false);

      if (res.success) {
        addToast(`Successfully applied to ${opportunity.companyName}! Application added to tracker.`, 'success');
        navigate('/student/applications');
      } else {
        addToast(res.message, 'error');
      }
    }, 400);
  };

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Student Portal', path: '/student/dashboard' },
          { label: 'Opportunities', path: '/student/opportunities' },
          { label: opportunity.companyName }
        ]}
      />

      {/* Top Banner / Actions Header */}
      <div className="card" style={{ padding: 24, margin: '14px 0 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              fontWeight: 800,
              border: '1px solid var(--color-border)'
            }}>
              {opportunity.companyName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.4rem', fontWeight: 700, margin: 0, color: 'var(--color-dark-blue)' }}>
                  {opportunity.jobRole}
                </h1>
                <span className="badge badge-primary">{opportunity.jobType || 'Full-Time'}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 4 }}>
                <strong>{opportunity.companyName}</strong> • {opportunity.jobLocation} • Mode: {opportunity.workMode}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button
              className="btn btn-secondary"
              onClick={() => addToast('Job description downloaded as PDF', 'info')}
            >
              <Download size={14} /> Download JD
            </button>

            {isApplied ? (
              <Link to="/student/applications" className="btn btn-secondary" style={{ borderColor: 'var(--color-success)', color: 'var(--color-success-text)' }}>
                <CheckCircle2 size={14} color="var(--color-success)" /> Track Application
              </Link>
            ) : isEligible ? (
              <button
                className="btn btn-primary"
                onClick={() => setConfirmModalOpen(true)}
              >
                <Send size={14} /> Apply Now
              </button>
            ) : (
              <button
                className="btn btn-secondary"
                disabled
                title="You do not meet all mandatory academic criteria for this drive."
              >
                Not Eligible to Apply
              </button>
            )}
          </div>
        </div>

        {/* Quick Highlights Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 12,
          marginTop: 20,
          paddingTop: 16,
          borderTop: '1px solid var(--color-border-subtle)',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Package CTC</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--color-primary)', marginTop: 2 }}>{opportunity.ctc}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Stipend / Bonus</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)', marginTop: 2 }}>{opportunity.stipend || 'Standard'}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Application Deadline</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)', marginTop: 2 }}>{opportunity.applicationDeadline}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Open Vacancies</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)', marginTop: 2 }}>{opportunity.vacancies} Positions</div>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Eligibility Matrix & Details */}
      <div className="grid-2">
        {/* Left Column: Job Description & Selection Process */}
        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <span className="card-title">
                <Briefcase size={16} color="var(--color-primary)" /> Job Description &amp; Scope
              </span>
            </div>
            <div className="card-body" style={{ lineHeight: 1.6, fontSize: 13 }}>
              <p style={{ marginBottom: 14 }}>{opportunity.jobDescription}</p>

              <h4 style={{ fontSize: 13.5, fontWeight: 700, marginTop: 16, marginBottom: 8 }}>
                Required Technical Competencies
              </h4>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                {(opportunity.requiredSkills || []).map((sk, idx) => (
                  <span key={idx} className="badge badge-primary">{sk}</span>
                ))}
              </div>

              <h4 style={{ fontSize: 13.5, fontWeight: 700, marginTop: 16, marginBottom: 8 }}>
                Work Mode &amp; Location Logistics
              </h4>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 12.5 }}>
                Location: <strong>{opportunity.jobLocation}</strong>. Selected graduates will undergo 6 months of initial project training and onboarding before permanent role confirmation.
              </p>
            </div>
          </div>

          {/* Selection Rounds */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <span className="card-title">
                <Users size={16} color="var(--color-primary)" /> Multi-Stage Selection Process
              </span>
            </div>
            <div className="card-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(opportunity.selectionProcess || []).map((step, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--color-surface-subtle)',
                      border: '1px solid var(--color-border)'
                    }}
                  >
                    <span style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-primary)',
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {idx + 1}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Deterministic Rule-Based Eligibility Card */}
        <div>
          <EligibilityCard student={student} opportunity={opportunity} />

          {/* Quick Academic Summary */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Student Profile Summary</span>
              <Link to="/student/profile" style={{ fontSize: 12 }}>Edit Profile →</Link>
            </div>
            <div className="card-body" style={{ fontSize: 12.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
                <span className="text-muted">Graduation Degree:</span>
                <span className="font-semibold">{student.course} ({student.department})</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
                <span className="text-muted">MAKAUT Registration:</span>
                <span className="font-semibold">{student.regNo}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
                <span className="text-muted">Primary Resume:</span>
                <span className="font-semibold text-primary-color">v1.2 (Product &amp; Cloud)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                <span className="text-muted">Verification Status:</span>
                <span className="badge badge-success">{student.verificationStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmModalOpen && (
        <div className="modal-overlay" onClick={() => setConfirmModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 480 }}>
            <div className="modal-header">
              <h3 className="card-title">Confirm Application Submission</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setConfirmModalOpen(false)}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                You are submitting your verified academic profile and primary resume <strong>(v1.2)</strong> to{' '}
                <strong>{opportunity.companyName}</strong> for the position of <strong>{opportunity.jobRole}</strong>.
              </p>
              <div style={{
                marginTop: 12,
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-surface-subtle)',
                fontSize: 12
              }}>
                <div>• Roll No: {student.rollNo}</div>
                <div>• Current CGPA: {student.cgpa}</div>
                <div>• Active Backlogs: {student.activeBacklogs || 0}</div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setConfirmModalOpen(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleApply} disabled={applying}>
                {applying ? 'Submitting...' : 'Confirm & Apply'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
