import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { DataTable } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import {
  Layers,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Calendar,
  Download,
  Filter,
  FileText
} from 'lucide-react';

export const TpoApplications = () => {
  const { applications, opportunities, storage, refreshData } = useAppData();
  const { addToast } = useToast();

  const [selectedCompany, setSelectedCompany] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [activeApp, setActiveApp] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [newRound, setNewRound] = useState('');
  const [tpoRemarks, setTpoRemarks] = useState('');
  const [interviewTime, setInterviewTime] = useState('');

  const filteredApps = applications.filter(a => {
    if (selectedCompany && a.companyName !== selectedCompany) return false;
    if (selectedStatus && a.status !== selectedStatus) return false;
    return true;
  });

  const handleOpenAction = (app) => {
    setActiveApp(app);
    setNewStatus(app.status);
    setNewRound(app.currentRound);
    setTpoRemarks(app.tpoRemarks || '');
    setInterviewTime(app.nextInterview || '');
  };

  const handleUpdateStatus = (e) => {
    e.preventDefault();
    if (!activeApp) return;

    storage.updateApplicationStatus(activeApp.id, newStatus, newRound, tpoRemarks, interviewTime);
    refreshData();
    setActiveApp(null);
    addToast(`Updated application for ${activeApp.studentName} (${activeApp.companyName})!`, 'success');
  };

  const columns = [
    {
      header: 'Student Name',
      accessor: 'studentName',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600 }}>{row.studentName}</div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{row.studentDept || 'CSE'} • CGPA {row.studentCgpa || '8.42'}</div>
        </div>
      )
    },
    {
      header: 'Company & Role',
      accessor: 'companyName',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--color-dark-blue)' }}>{row.companyName}</div>
          <div style={{ fontSize: 11.5, color: 'var(--color-text-secondary)' }}>{row.jobRole}</div>
        </div>
      )
    },
    {
      header: 'Current Stage',
      accessor: 'currentRound',
      render: (row) => (
        <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{row.currentRound}</span>
      )
    },
    {
      header: 'Applied Date',
      accessor: 'appliedDate',
      sortable: true
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => <StatusBadge status={row.status} />
    },
    {
      header: 'Actions',
      render: (row) => (
        <button className="btn btn-secondary btn-sm" onClick={() => handleOpenAction(row)}>
          Manage Status
        </button>
      )
    }
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Application Management' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Candidate Recruitment Pipeline</h1>
          <p className="page-subtitle">
            Shortlist candidates, schedule interview rounds, update statuses, and log official remarks.
          </p>
        </div>
      </div>

      <div className="card" style={{ padding: '12px 16px', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <select
            className="form-select"
            style={{ width: 'auto' }}
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
          >
            <option value="">All Companies</option>
            {opportunities.map(o => (
              <option key={o.id} value={o.companyName}>{o.companyName}</option>
            ))}
          </select>

          <select
            className="form-select"
            style={{ width: 'auto' }}
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview Scheduled">Interview Scheduled</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredApps}
        pageSize={8}
      />

      {/* Status Update Modal */}
      {activeApp && (
        <Modal
          isOpen={Boolean(activeApp)}
          onClose={() => setActiveApp(null)}
          title={`Update Recruitment Status — ${activeApp.studentName}`}
          maxWidth={540}
        >
          <form onSubmit={handleUpdateStatus}>
            <div style={{
              padding: '12px 14px',
              backgroundColor: 'var(--color-surface-subtle)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: 16,
              fontSize: 12.5
            }}>
              <div><strong>Company:</strong> {activeApp.companyName}</div>
              <div><strong>Position:</strong> {activeApp.jobRole}</div>
              <div><strong>Applied:</strong> {activeApp.appliedDate}</div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Application Status</label>
                <select
                  className="form-select"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option value="Applied">Applied</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview Scheduled">Interview Scheduled</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Current Round</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Technical Round 2 (System)"
                  value={newRound}
                  onChange={(e) => setNewRound(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Next Scheduled Interview / Test Date</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 2024-12-04 10:30 AM (Microsoft Teams)"
                value={interviewTime}
                onChange={(e) => setInterviewTime(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Official TPO Remarks (Visible to Student)</label>
              <textarea
                className="form-textarea"
                placeholder="Guidance, feedback, or instructions for candidate..."
                value={tpoRemarks}
                onChange={(e) => setTpoRemarks(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setActiveApp(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save &amp; Broadcast Update
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
