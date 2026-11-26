import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { ResumePreviewModal } from '../../components/student/ResumePreviewModal';
import {
  FileText,
  Upload,
  CheckCircle2,
  Download,
  Eye,
  Star,
  Trash2,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export const StudentResume = () => {
  const { students, resumes, storage, refreshData } = useAppData();
  const { addToast } = useToast();
  const student = students.find(s => s.id === 'STU-2021-001') || students[0] || {};

  const [previewResume, setPreviewResume] = useState(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [newVersionName, setNewVersionName] = useState('');
  const [newTargetRoles, setNewTargetRoles] = useState('Full Stack / SDE');
  const [selectedFile, setSelectedFile] = useState(null);

  const handleSetPrimary = (resumeId) => {
    storage.setPrimaryResume(resumeId);
    refreshData();
    addToast('Primary resume updated for all company applications!', 'success');
  };

  const handleUploadResume = (e) => {
    e.preventDefault();
    if (!newVersionName) {
      addToast('Please enter a version label', 'error');
      return;
    }

    const newResume = {
      version: newVersionName,
      fileName: selectedFile ? selectedFile.name : `Rahul_Sharma_Resume_${Date.now().toString().slice(-4)}.pdf`,
      targetRoles: newTargetRoles,
      pages: 1,
      highlights: 'Updated coursework, algorithms, and projects'
    };

    storage.addStudentResume(newResume);
    refreshData();
    setUploadModalOpen(false);
    setNewVersionName('');
    setSelectedFile(null);
    addToast('New resume uploaded and queued for TPO verification!', 'success');
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Resume Management' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Resume Management</h1>
          <p className="page-subtitle">
            Upload, preview, and select your primary ATS resume submitted for institutional placement drives.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setUploadModalOpen(true)}>
          <Upload size={14} /> Upload New Version
        </button>
      </div>

      {/* Primary Resume Highlight Banner */}
      {resumes.find(r => r.isPrimary) && (
        <div style={{
          backgroundColor: 'var(--color-primary-light)',
          border: '1px solid var(--color-primary-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          marginBottom: 20,
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-primary)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Star size={20} fill="#FFFFFF" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-dark-blue)' }}>
                  Active Primary Resume: {resumes.find(r => r.isPrimary).version}
                </span>
                <span className="badge badge-success">Used for Auto-Apply</span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', margin: '2px 0 0 0' }}>
                {resumes.find(r => r.isPrimary).fileName} • Target: {resumes.find(r => r.isPrimary).targetRoles}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setPreviewResume(resumes.find(r => r.isPrimary))}
            >
              <Eye size={13} /> Preview Resume
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => alert(`Downloading ${resumes.find(r => r.isPrimary).fileName}`)}
            >
              <Download size={13} /> Download
            </button>
          </div>
        </div>
      )}

      {/* Resumes List Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <FileText size={16} color="var(--color-primary)" /> All Uploaded Resumes ({resumes.length})
          </span>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
            PDF Format • Max 2 MB Allowed
          </span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Resume Version</th>
                <th>File Name &amp; Size</th>
                <th>Target Roles</th>
                <th>Upload Date</th>
                <th>TPO Verification Status</th>
                <th>Primary</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {resumes.map((res) => (
                <tr key={res.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <FileText size={16} color="var(--color-primary)" />
                      <span style={{ fontWeight: 600 }}>{res.version}</span>
                    </div>
                  </td>
                  <td>
                    <div>{res.fileName}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{res.size || '240 KB'}</div>
                  </td>
                  <td>
                    <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                      {res.targetRoles || 'Software Engineer'}
                    </span>
                  </td>
                  <td>{res.uploadDate}</td>
                  <td>
                    <span className="badge badge-success" style={{ gap: 4 }}>
                      <CheckCircle2 size={11} /> {res.status || 'Verified'}
                    </span>
                  </td>
                  <td>
                    {res.isPrimary ? (
                      <span className="badge badge-primary" style={{ gap: 4 }}>
                        <Star size={11} fill="currentColor" /> Primary
                      </span>
                    ) : (
                      <button
                        className="btn btn-ghost btn-sm"
                        style={{ fontSize: 11 }}
                        onClick={() => handleSetPrimary(res.id)}
                      >
                        Set as Primary
                      </button>
                    )}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setPreviewResume(res)}
                        title="Preview"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => alert(`Downloading ${res.fileName}`)}
                        title="Download"
                      >
                        <Download size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {uploadModalOpen && (
        <div className="modal-overlay" onClick={() => setUploadModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 500 }}>
            <div className="modal-header">
              <h3 className="card-title">Upload New Resume Version</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setUploadModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleUploadResume}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Version Label <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. v1.3 (Data Science Focused)"
                    required
                    value={newVersionName}
                    onChange={(e) => setNewVersionName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Target Roles / Specialization</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. SDE, Cloud, Machine Learning"
                    value={newTargetRoles}
                    onChange={(e) => setNewTargetRoles(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Select PDF Document <span className="required">*</span></label>
                  <div style={{
                    border: '2px dashed var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '24px 16px',
                    textAlign: 'center',
                    backgroundColor: 'var(--color-surface-subtle)',
                    cursor: 'pointer'
                  }}>
                    <Upload size={24} color="var(--color-text-muted)" style={{ margin: '0 auto 8px auto' }} />
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Click to choose PDF file</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
                      {selectedFile ? selectedFile.name : 'PDF up to 5 MB'}
                    </div>
                    <input
                      type="file"
                      accept=".pdf"
                      style={{ display: 'none' }}
                      id="resume-file-input"
                      onChange={(e) => setSelectedFile(e.target.files[0])}
                    />
                    <label
                      htmlFor="resume-file-input"
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: 10, cursor: 'pointer' }}
                    >
                      Browse File
                    </label>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setUploadModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Upload &amp; Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PDF Resume Preview Modal */}
      <ResumePreviewModal
        isOpen={Boolean(previewResume)}
        onClose={() => setPreviewResume(null)}
        resume={previewResume}
        student={student}
      />
    </div>
  );
};
