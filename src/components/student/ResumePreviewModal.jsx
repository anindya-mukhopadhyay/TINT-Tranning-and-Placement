import React from 'react';
import { Modal } from '../common/Modal';
import { Download, CheckCircle2, FileText, Printer, ExternalLink } from 'lucide-react';

export const ResumePreviewModal = ({ isOpen, onClose, resume, student }) => {
  if (!resume || !student) return null;

  const handleDownload = () => {
    alert(`Downloading ${resume.fileName || 'Resume.pdf'}`);
  };

  const footer = (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--color-text-secondary)' }}>
        <CheckCircle2 size={14} color="var(--color-success)" />
        <span>Verified by TPO Placement Cell • ATS Score: 94/100</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn btn-secondary btn-sm" onClick={onClose}>
          Close
        </button>
        <button className="btn btn-primary btn-sm" onClick={handleDownload}>
          <Download size={13} /> Download PDF
        </button>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Resume Preview — ${resume.version || 'v1.2'}`}
      maxWidth={720}
      footer={footer}
    >
      <div style={{
        backgroundColor: '#FFFFFF',
        color: '#1E293B',
        padding: '28px 32px',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-sm)',
        fontFamily: 'var(--font-sans)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
      }}>
        {/* ATS Resume Header */}
        <div style={{ textAlign: 'center', borderBottom: '2px solid #2563EB', paddingBottom: 16, marginBottom: 16 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0F2746', margin: 0, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {student.name}
          </h2>
          <div style={{ fontSize: 12, color: '#475569', marginTop: 4 }}>
            {student.department} • Techno International New Town (MAKAUT)
          </div>
          <div style={{ fontSize: 11.5, color: '#64748B', marginTop: 4, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span>{student.email}</span>
            <span>•</span>
            <span>{student.phone || '+91 98302 44102'}</span>
            <span>•</span>
            <span>Kolkata, India</span>
            <span>•</span>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: '#2563EB' }}>LinkedIn</a>
            <span>•</span>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: '#2563EB' }}>GitHub</a>
          </div>
        </div>

        {/* Education */}
        <div style={{ marginBottom: 14 }}>
          <h4 style={{ fontSize: 12.5, fontWeight: 700, color: '#173B68', textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0', paddingBottom: 3, marginBottom: 6 }}>
            Education
          </h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <div>
              <strong>Techno International New Town (MAKAUT)</strong> — B.Tech Computer Science &amp; Engg.
            </div>
            <div style={{ color: '#64748B' }}>2021 – 2025 | CGPA: {student.cgpa} / 10.0</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: '#64748B', marginTop: 2 }}>
            <span>Delhi Public School, Kolkata — Class 12 CBSE (Science)</span>
            <span>Percentage: 88.6%</span>
          </div>
        </div>

        {/* Technical Skills */}
        <div style={{ marginBottom: 14 }}>
          <h4 style={{ fontSize: 12.5, fontWeight: 700, color: '#173B68', textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0', paddingBottom: 3, marginBottom: 6 }}>
            Technical Competencies
          </h4>
          <div style={{ fontSize: 11.5, lineHeight: 1.6 }}>
            <div><strong>Languages:</strong> Java, Python, C++, JavaScript (ES6+), SQL</div>
            <div><strong>Frameworks &amp; Web:</strong> React.js, Node.js, Express, Tailwind CSS, REST APIs</div>
            <div><strong>Cloud &amp; DevOps:</strong> AWS (EC2, S3, RDS), Docker, Git &amp; GitHub Actions, Linux</div>
            <div><strong>Core CS:</strong> Data Structures &amp; Algorithms, DBMS, Operating Systems, Computer Networks</div>
          </div>
        </div>

        {/* Experience */}
        <div style={{ marginBottom: 14 }}>
          <h4 style={{ fontSize: 12.5, fontWeight: 700, color: '#173B68', textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0', paddingBottom: 3, marginBottom: 6 }}>
            Internship Experience
          </h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
            <span>CloudNative Labs — Software Development Engineer Intern</span>
            <span style={{ color: '#64748B', fontWeight: 400 }}>Jun 2024 – Aug 2024 | Bengaluru</span>
          </div>
          <ul style={{ fontSize: 11.5, paddingLeft: 18, marginTop: 4, color: '#334155', lineHeight: 1.5 }}>
            <li>Architected microservices using React and Node.js, reducing dashboard query latency by 32%.</li>
            <li>Designed SQL stored procedures and automated test pipelines with Jest and Docker.</li>
          </ul>
        </div>

        {/* Projects */}
        <div style={{ marginBottom: 14 }}>
          <h4 style={{ fontSize: 12.5, fontWeight: 700, color: '#173B68', textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0', paddingBottom: 3, marginBottom: 6 }}>
            Key Projects
          </h4>
          <div style={{ fontSize: 12, fontWeight: 600 }}>
            CampusOS — Enterprise Training &amp; Placement ERP
          </div>
          <p style={{ fontSize: 11.5, color: '#334155', marginTop: 2, lineHeight: 1.5 }}>
            Built a unified 11-portal institutional ERP platform serving 3,000+ students and recruiters with rule-based eligibility evaluation, cross-portal internal mailbox, and real-time attendance syncing.
          </p>
        </div>
      </div>
    </Modal>
  );
};
