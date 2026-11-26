import React, { useState, useMemo } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { FilterBar } from '../../components/common/FilterBar';
import { DataTable } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { ResumePreviewModal } from '../../components/student/ResumePreviewModal';
import {
  Users,
  CheckCircle2,
  FileText,
  Download,
  Eye,
  ShieldCheck,
  Search,
  MessageSquare,
  Award
} from 'lucide-react';

export const TpoStudents = () => {
  const { students, resumes, storage, refreshData } = useAppData();
  const { addToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [activeStudent, setActiveStudent] = useState(null);
  const [remarksInput, setRemarksInput] = useState('');
  const [previewResume, setPreviewResume] = useState(null);

  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const matches = s.name.toLowerCase().includes(q) ||
          s.rollNo.includes(q) ||
          s.email.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q);
        if (!matches) return false;
      }
      if (selectedDept && s.department !== selectedDept) return false;
      if (selectedStatus && s.placementStatus !== selectedStatus) return false;
      return true;
    });
  }, [students, searchTerm, selectedDept, selectedStatus]);

  const handleApproveProfile = (stu) => {
    storage.updateStudentProfile({
      ...stu,
      verificationStatus: 'Verified',
      placementStatus: stu.placementStatus === 'Under Review' ? 'Eligible' : stu.placementStatus
    });
    refreshData();
    setActiveStudent(null);
    addToast(`Student profile for ${stu.name} verified and approved for placement drives!`, 'success');
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      ["Roll No,Name,Department,CGPA,10th %,12th %,Verification,Placement Status"]
        .concat(filteredStudents.map(s => `${s.rollNo},${s.name},${s.department},${s.cgpa},${s.tenthPercent},${s.twelfthPercent},${s.verificationStatus},${s.placementStatus}`))
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TINT_Students_Batch2025.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Exported student roster to CSV successfully!', 'success');
  };

  const columns = [
    {
      header: 'Student Name & Roll',
      accessor: 'name',
      sortable: true,
      render: (row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{row.name}</div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Roll: {row.rollNo}</div>
        </div>
      )
    },
    {
      header: 'Department',
      accessor: 'department',
      sortable: true
    },
    {
      header: 'CGPA',
      accessor: 'cgpa',
      sortable: true,
      render: (row) => (
        <span style={{ fontWeight: 700, color: row.cgpa >= 8.0 ? 'var(--color-primary)' : 'inherit' }}>
          {row.cgpa}
        </span>
      )
    },
    {
      header: '10th / 12th %',
      accessor: 'tenthPercent',
      render: (row) => (
        <span>{row.tenthPercent}% / {row.twelfthPercent}%</span>
      )
    },
    {
      header: 'Profile Status',
      accessor: 'verificationStatus',
      render: (row) => <StatusBadge status={row.verificationStatus} />
    },
    {
      header: 'Placement Status',
      accessor: 'placementStatus',
      render: (row) => <StatusBadge status={row.placementStatus} />
    },
    {
      header: 'Actions',
      render: (row) => (
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setActiveStudent(row)}
            title="View Details"
          >
            <Eye size={13} /> Review
          </button>
        </div>
      )
    }
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Student Management' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Institutional Student Directory</h1>
          <p className="page-subtitle">
            Audit student profiles, verify academic records, approve drive access, and export reports.
          </p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={handleExportCSV}>
          <Download size={14} /> Export CSV Roster
        </button>
      </div>

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search student name, roll number, or department..."
        filters={[
          {
            label: 'All Departments',
            value: selectedDept,
            onChange: setSelectedDept,
            options: [
              { label: 'CSE', value: 'CSE' },
              { label: 'IT', value: 'IT' },
              { label: 'ECE', value: 'ECE' },
              { label: 'EE', value: 'EE' }
            ]
          },
          {
            label: 'All Placement Statuses',
            value: selectedStatus,
            onChange: setSelectedStatus,
            options: [
              { label: 'Placed', value: 'Placed' },
              { label: 'Eligible', value: 'Eligible' },
              { label: 'Shortlisted', value: 'Shortlisted' },
              { label: 'Under Review', value: 'Under Review' }
            ]
          }
        ]}
        onReset={() => {
          setSearchTerm('');
          setSelectedDept('');
          setSelectedStatus('');
        }}
      />

      <DataTable
        columns={columns}
        data={filteredStudents}
        pageSize={8}
      />

      {/* Student Audit Modal */}
      {activeStudent && (
        <Modal
          isOpen={Boolean(activeStudent)}
          onClose={() => setActiveStudent(null)}
          title={`Student Profile Audit — ${activeStudent.name}`}
          maxWidth={640}
          footer={
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setPreviewResume(resumes[0])}
              >
                <FileText size={13} /> View Resume
              </button>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm" onClick={() => setActiveStudent(null)}>
                  Close
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleApproveProfile(activeStudent)}
                >
                  <ShieldCheck size={14} /> Verify &amp; Approve Student
                </button>
              </div>
            </div>
          }
        >
          <div style={{ fontSize: 13 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Roll / Reg Number</div>
                <div style={{ fontWeight: 600 }}>{activeStudent.rollNo} / {activeStudent.regNo}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Department &amp; Batch</div>
                <div style={{ fontWeight: 600 }}>{activeStudent.department} (Batch 2025)</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Cumulative CGPA</div>
                <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{activeStudent.cgpa} / 10.0</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Class 10 / 12 Percentages</div>
                <div style={{ fontWeight: 600 }}>{activeStudent.tenthPercent}% / {activeStudent.twelfthPercent}%</div>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 4 }}>Technical Skills</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {(activeStudent.skills || []).map((sk, idx) => (
                  <span key={idx} className="badge badge-primary">{sk}</span>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">TPO Internal Audit Remarks</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 60 }}
                placeholder="Add confidential placement cell notes..."
                value={remarksInput}
                onChange={(e) => setRemarksInput(e.target.value)}
              />
            </div>
          </div>
        </Modal>
      )}

      {/* Resume Preview */}
      <ResumePreviewModal
        isOpen={Boolean(previewResume)}
        onClose={() => setPreviewResume(null)}
        resume={previewResume}
        student={activeStudent || students[0]}
      />
    </div>
  );
};
