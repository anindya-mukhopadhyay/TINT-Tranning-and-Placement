import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import {
  FolderCheck,
  Upload,
  FileCheck,
  CheckCircle2,
  Clock,
  Eye,
  Download,
  AlertCircle,
  Plus
} from 'lucide-react';

export const StudentDocuments = () => {
  const { documents, storage, refreshData } = useAppData();
  const { addToast } = useToast();

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [category, setCategory] = useState('Academic');
  const [selectedFile, setSelectedFile] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!docTitle) {
      addToast('Please enter a document title', 'error');
      return;
    }

    const newDoc = {
      title: docTitle,
      category,
      file: selectedFile ? selectedFile.name : `${docTitle.replace(/\s+/g, '_')}.pdf`,
      verificationStatus: 'Pending Verification'
    };

    storage.addStudentDocument(newDoc);
    refreshData();
    setUploadModalOpen(false);
    setDocTitle('');
    setSelectedFile(null);
    addToast('Document uploaded successfully and queued for TPO verification!', 'success');
  };

  const handlePreview = (doc) => {
    alert(`Previewing Document: ${doc.title} (${doc.file})\nStatus: ${doc.verificationStatus}`);
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Document Locker' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Document Locker &amp; Verification</h1>
          <p className="page-subtitle">
            Upload marksheets, institutional credentials, and certifications for official placement eligibility audit.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setUploadModalOpen(true)}>
          <Plus size={14} /> Upload Document
        </button>
      </div>

      {/* Verification Notice */}
      <div style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        marginBottom: 20
      }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          backgroundColor: 'var(--color-success-light)',
          color: 'var(--color-success)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          <CheckCircle2 size={20} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-primary)' }}>
            Institutional Document Verification Active
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>
            All Class 10, Class 12, and consolidated MAKAUT marksheets have been cross-verified with registrar records.
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {documents.map((doc) => (
          <div key={doc.id} className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                <span className="badge badge-neutral" style={{ fontSize: 10.5 }}>{doc.category || 'Academic'}</span>
                <span className={`badge ${doc.verificationStatus === 'Verified' ? 'badge-success' : 'badge-warning'}`}>
                  {doc.verificationStatus}
                </span>
              </div>

              <h4 style={{ fontSize: 13.5, fontWeight: 700, margin: '0 0 6px 0', color: 'var(--color-text-primary)' }}>
                {doc.title}
              </h4>
              <div style={{ fontSize: 11.5, color: 'var(--color-text-muted)' }}>
                File: {doc.file}
              </div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
                Uploaded: {doc.uploadedDate}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, paddingTop: 10, borderTop: '1px solid var(--color-border-subtle)' }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => handlePreview(doc)}>
                <Eye size={13} /> Preview
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => alert(`Downloading ${doc.file}`)}>
                <Download size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {uploadModalOpen && (
        <div className="modal-overlay" onClick={() => setUploadModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 480 }}>
            <div className="modal-header">
              <h3 className="card-title">Upload Verification Document</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setUploadModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleUpload}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Document Title <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Semester 7 Grade Sheet"
                    required
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Academic">Academic Marksheet</option>
                    <option value="Identity">College Identity / Aadhaar</option>
                    <option value="Certification">Skill Certification</option>
                    <option value="Experience">Internship Experience Letter</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">File Attachment (PDF / JPG) <span className="required">*</span></label>
                  <input
                    type="file"
                    className="form-control"
                    required
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setUploadModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Upload Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
