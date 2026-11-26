import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import {
  Compass,
  CheckCircle2,
  XCircle,
  FileText,
  Mail,
  User,
  Building2,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

export const TpoCompanyConnect = () => {
  const { corridorSubmissions, storage, refreshData } = useAppData();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('All');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [tpoRemarks, setTpoRemarks] = useState('');

  const filtered = corridorSubmissions.filter(c => {
    if (activeTab === 'Pending') return c.status === 'Pending Review' || c.status === 'Under Discussion';
    if (activeTab === 'Approved') return c.status === 'Approved';
    if (activeTab === 'Rejected') return c.status === 'Rejected';
    return true;
  });

  const handleOpenDetail = (sub) => {
    setSelectedSubmission(sub);
    setTpoRemarks(sub.tpoRemarks || '');
  };

  const handleApprove = (sub) => {
    storage.approveCorridorOpportunity(sub.id, tpoRemarks || 'Approved by Head TPO for immediate publication.');
    refreshData();
    setSelectedSubmission(null);
    addToast(`Opportunity from ${sub.companyName} approved & published to eligible students!`, 'success');
  };

  const handleReject = (sub) => {
    storage.rejectCorridorOpportunity(sub.id, tpoRemarks || 'Criteria does not match college guidelines.');
    refreshData();
    setSelectedSubmission(null);
    addToast(`Submission from ${sub.companyName} rejected. Recruiter notified.`, 'error');
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Company Connect (Opportunity Corridor)' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Company Opportunity Corridor (Inbound Queue)</h1>
          <p className="page-subtitle">
            Review recruitment proposals submitted by registered corporate recruiters before publishing to students.
          </p>
        </div>
      </div>

      {/* Governance Notice */}
      <div style={{
        backgroundColor: 'var(--color-primary-light)',
        border: '1px solid var(--color-primary-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 18px',
        marginBottom: 20,
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }}>
        <ShieldCheck size={22} color="var(--color-primary)" style={{ flexShrink: 0 }} />
        <div style={{ fontSize: 12.5, color: 'var(--color-dark-blue)', lineHeight: 1.5 }}>
          <strong>Institutional Governance Rule:</strong> External recruiters can submit proposals to the corridor,
          but openings only reach the student body after official TPO review and approval.
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {['All', 'Pending', 'Approved', 'Rejected'].map((tab) => (
          <button
            key={tab}
            className={`btn btn-sm ${activeTab === tab ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Corridor Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <Compass size={16} color="var(--color-primary)" /> Inbound Opportunity Proposals ({filtered.length})
          </span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Company &amp; Recruiter</th>
                <th>Proposed Role</th>
                <th>Package CTC</th>
                <th>Criteria Mandate</th>
                <th>Submission Date</th>
                <th>Approval Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub) => (
                <tr key={sub.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--color-dark-blue)' }}>{sub.companyName}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                      Contact: {sub.hrName} ({sub.email})
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{sub.role}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Vacancies: {sub.vacancies}</div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{sub.ctc}</span>
                  </td>
                  <td>
                    <div>Min {sub.minCgpa} CGPA</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                      {(sub.eligibleBranches || []).join(', ')}
                    </div>
                  </td>
                  <td>{sub.submissionDate}</td>
                  <td>
                    <StatusBadge status={sub.status} />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleOpenDetail(sub)}>
                      Review &amp; Decide
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedSubmission && (
        <Modal
          isOpen={Boolean(selectedSubmission)}
          onClose={() => setSelectedSubmission(null)}
          title={`Review Proposal — ${selectedSubmission.companyName}`}
          maxWidth={620}
          footer={
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleReject(selectedSubmission)}
                disabled={selectedSubmission.status === 'Approved'}
              >
                <XCircle size={14} /> Reject Proposal
              </button>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm" onClick={() => setSelectedSubmission(null)}>
                  Close
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleApprove(selectedSubmission)}
                  disabled={selectedSubmission.status === 'Approved'}
                >
                  <CheckCircle2 size={14} />
                  {selectedSubmission.status === 'Approved' ? 'Already Approved' : 'Approve & Publish to Students'}
                </button>
              </div>
            </div>
          }
        >
          <div style={{ fontSize: 13 }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 12,
              padding: 14,
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-surface-subtle)',
              marginBottom: 16
            }}>
              <div>
                <span className="text-muted">Job Role:</span>
                <div className="font-semibold">{selectedSubmission.role}</div>
              </div>
              <div>
                <span className="text-muted">Proposed Package:</span>
                <div className="font-bold text-primary-color">{selectedSubmission.ctc} (Stipend: {selectedSubmission.stipend})</div>
              </div>
              <div>
                <span className="text-muted">Eligible Departments:</span>
                <div className="font-semibold">{(selectedSubmission.eligibleBranches || []).join(', ')}</div>
              </div>
              <div>
                <span className="text-muted">Academic Cutoff:</span>
                <div className="font-semibold">CGPA &gt;= {selectedSubmission.minCgpa}, Max {selectedSubmission.maxBacklogs} Backlogs</div>
              </div>
              <div>
                <span className="text-muted">Recruiter Contact:</span>
                <div>{selectedSubmission.hrName} • {selectedSubmission.email}</div>
              </div>
              <div>
                <span className="text-muted">Uploaded JD Document:</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--color-primary)' }}>
                  <FileText size={13} /> {selectedSubmission.jdDocument || 'Job_Description.pdf'}
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">TPO Evaluation &amp; Approval Remarks</label>
              <textarea
                className="form-textarea"
                placeholder="Notes for recruiter and student notification records..."
                value={tpoRemarks}
                onChange={(e) => setTpoRemarks(e.target.value)}
              />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
