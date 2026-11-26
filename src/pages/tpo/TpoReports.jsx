import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { useToast } from '../../context/ToastContext';
import { FileText, Download, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';

export const TpoReports = () => {
  const { addToast } = useToast();

  const handleExport = (reportName) => {
    addToast(`Generated & exported ${reportName} (PDF/CSV)`, 'success');
  };

  const reports = [
    {
      title: 'NIRF Placement Metrics Report (Batch 2025)',
      desc: 'Standard Ministry of Education NIRF format detailing median salaries, number of placed students, and higher studies progression.',
      format: 'PDF & Excel',
      size: '1.4 MB'
    },
    {
      title: 'MAKAUT University Placement Compliance Report',
      desc: 'Affiliation compliance metrics mapping semester results, backlogs, and verified job offer letters.',
      format: 'PDF',
      size: '890 KB'
    },
    {
      title: 'Company-Wise Recruitment Summary (2024-2025)',
      desc: 'Full list of participating recruiters, visiting dates, selection ratios, and compensation CTC matrices.',
      format: 'Excel Spreadsheet',
      size: '520 KB'
    },
    {
      title: 'Department-Wise Placement Performance Audit',
      desc: 'Comparative analysis of CSE, IT, ECE, EE, ME, and Civil engineering hiring ratios.',
      format: 'PDF Report',
      size: '1.1 MB'
    }
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Audit & Accreditation Reports' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Institutional Reports &amp; Accreditation Data</h1>
          <p className="page-subtitle">
            Export verified placement datasets for NIRF, NBA, NAAC, and MAKAUT regulatory audits.
          </p>
        </div>
      </div>

      <div className="grid-2">
        {reports.map((rep, idx) => (
          <div key={idx} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="badge badge-primary">{rep.format}</span>
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{rep.size}</span>
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-dark-blue)', marginBottom: 6 }}>
                {rep.title}
              </h3>
              <p style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {rep.desc}
              </p>
            </div>

            <div style={{ display: 'flex', gap: 8, paddingTop: 12, borderTop: '1px solid var(--color-border-subtle)' }}>
              <button
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={() => handleExport(rep.title)}
              >
                <Download size={13} /> Export Report
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
