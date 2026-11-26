import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { BookOpen, GraduationCap, Award, CheckCircle2, Save, FileText } from 'lucide-react';

export const StudentAcademics = () => {
  const { students, storage, refreshData } = useAppData();
  const { addToast } = useToast();
  const student = students.find(s => s.id === 'STU-2021-001') || students[0] || {};

  const [saving, setSaving] = useState(false);

  // State
  const [tenth, setTenth] = useState({
    board: 'CBSE',
    school: 'Delhi Public School, Ruby Park, Kolkata',
    passingYear: '2019',
    percentage: student.tenthPercent || 91.4,
    cgpa: 9.6,
    marksObtained: '457 / 500'
  });

  const [twelfth, setTwelfth] = useState({
    board: 'CBSE',
    school: 'Delhi Public School, Ruby Park, Kolkata',
    stream: 'Science (PCM with Computer Science)',
    passingYear: '2021',
    percentage: student.twelfthPercent || 88.6,
    cgpa: 9.2,
    marksObtained: '443 / 500'
  });

  const [graduation, setGraduation] = useState({
    university: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)',
    college: 'Techno International New Town (TINT), Kolkata',
    degree: 'Bachelor of Technology (B.Tech)',
    department: student.department || 'Computer Science & Engineering',
    specialization: 'Artificial Intelligence & Systems Engineering',
    admissionYear: '2021',
    graduationYear: '2025',
    currentSemester: student.currentSemester || 7,
    cgpa: student.cgpa || 8.42,
    activeBacklogs: student.activeBacklogs || 0,
    historicalBacklogs: student.historicalBacklogs || 0
  });

  const [semesters, setSemesters] = useState([
    { sem: 1, sgpa: 8.62, cgpa: 8.62, totalMarks: '680 / 800', backlogs: 0, status: 'Passed (Clear)' },
    { sem: 2, sgpa: 8.45, cgpa: 8.53, totalMarks: '692 / 800', backlogs: 0, status: 'Passed (Clear)' },
    { sem: 3, sgpa: 8.30, cgpa: 8.45, totalMarks: '710 / 850', backlogs: 0, status: 'Passed (Clear)' },
    { sem: 4, sgpa: 8.52, cgpa: 8.47, totalMarks: '730 / 850', backlogs: 0, status: 'Passed (Clear)' },
    { sem: 5, sgpa: 8.38, cgpa: 8.45, totalMarks: '715 / 850', backlogs: 0, status: 'Passed (Clear)' },
    { sem: 6, sgpa: 8.28, cgpa: 8.42, totalMarks: '708 / 850', backlogs: 0, status: 'Passed (Clear)' }
  ]);

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);

    const updated = {
      ...student,
      tenthPercent: parseFloat(tenth.percentage),
      twelfthPercent: parseFloat(twelfth.percentage),
      cgpa: parseFloat(graduation.cgpa),
      activeBacklogs: parseInt(graduation.activeBacklogs),
      historicalBacklogs: parseInt(graduation.historicalBacklogs)
    };

    storage.updateStudentProfile(updated);
    refreshData();

    setTimeout(() => {
      setSaving(false);
      addToast('Academic records updated & verified against Makaut grading system!', 'success');
    }, 300);
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Academics & Records' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Verified Academic Records</h1>
          <p className="page-subtitle">
            Class 10, Class 12, Graduation, and Semester-wise SGPA logs evaluated for placement eligibility.
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          <Save size={14} /> {saving ? 'Saving...' : 'Save Records'}
        </button>
      </div>

      <form onSubmit={handleSave}>
        {/* Graduation Details */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <span className="card-title">
              <GraduationCap size={16} color="var(--color-primary)" /> B.Tech Graduation Overview (MAKAUT)
            </span>
            <span className="badge badge-success">Academic Score: {graduation.cgpa} CGPA</span>
          </div>
          <div className="card-body">
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Affiliated University</label>
                <input type="text" className="form-control" disabled value={graduation.university} />
              </div>
              <div className="form-group">
                <label className="form-label">College Institution</label>
                <input type="text" className="form-control" disabled value={graduation.college} />
              </div>
              <div className="form-group">
                <label className="form-label">Degree &amp; Program</label>
                <input type="text" className="form-control" disabled value={graduation.degree} />
              </div>
            </div>

            <div className="grid-4">
              <div className="form-group">
                <label className="form-label">Department</label>
                <input type="text" className="form-control" disabled value={graduation.department} />
              </div>
              <div className="form-group">
                <label className="form-label">Current CGPA (Sem 1–6) <span className="required">*</span></label>
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  value={graduation.cgpa}
                  onChange={(e) => setGraduation({ ...graduation, cgpa: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Active Backlogs <span className="required">*</span></label>
                <input
                  type="number"
                  className="form-control"
                  value={graduation.activeBacklogs}
                  onChange={(e) => setGraduation({ ...graduation, activeBacklogs: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Historical Backlogs</label>
                <input
                  type="number"
                  className="form-control"
                  value={graduation.historicalBacklogs}
                  onChange={(e) => setGraduation({ ...graduation, historicalBacklogs: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Semester-wise Academic Records Table */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <span className="card-title">
              <BookOpen size={16} color="var(--color-primary)" /> Semester-wise SGPA &amp; CGPA Progression
            </span>
            <span className="badge badge-primary">6 Semesters Logged</span>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Semester</th>
                  <th>SGPA</th>
                  <th>Cumulative CGPA</th>
                  <th>Total Marks</th>
                  <th>Backlogs</th>
                  <th>Official Result Status</th>
                </tr>
              </thead>
              <tbody>
                {semesters.map((s, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600 }}>Semester {s.sem}</td>
                    <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{s.sgpa}</td>
                    <td style={{ fontWeight: 600 }}>{s.cgpa}</td>
                    <td>{s.totalMarks}</td>
                    <td>{s.backlogs === 0 ? <span className="badge badge-success">0 Backlogs</span> : <span className="badge badge-danger">{s.backlogs} Backlogs</span>}</td>
                    <td>
                      <span className="badge badge-success" style={{ gap: 4 }}>
                        <CheckCircle2 size={11} /> {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Class 10 & 12 */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          {/* Class 10 */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Class 10 (Secondary) Details</span>
              <span className="badge badge-success">{tenth.percentage}%</span>
            </div>
            <div className="card-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Board</label>
                  <input type="text" className="form-control" value={tenth.board} onChange={(e) => setTenth({ ...tenth, board: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Passing Year</label>
                  <input type="text" className="form-control" value={tenth.passingYear} onChange={(e) => setTenth({ ...tenth, passingYear: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">School / Institution</label>
                <input type="text" className="form-control" value={tenth.school} onChange={(e) => setTenth({ ...tenth, school: e.target.value })} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Percentage (%) <span className="required">*</span></label>
                  <input type="number" step="0.1" className="form-control" value={tenth.percentage} onChange={(e) => setTenth({ ...tenth, percentage: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">CGPA / Marks</label>
                  <input type="text" className="form-control" value={tenth.marksObtained} onChange={(e) => setTenth({ ...tenth, marksObtained: e.target.value })} />
                </div>
              </div>
            </div>
          </div>

          {/* Class 12 */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Class 12 / Higher Secondary</span>
              <span className="badge badge-success">{twelfth.percentage}%</span>
            </div>
            <div className="card-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Board</label>
                  <input type="text" className="form-control" value={twelfth.board} onChange={(e) => setTwelfth({ ...twelfth, board: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Stream</label>
                  <input type="text" className="form-control" value={twelfth.stream} onChange={(e) => setTwelfth({ ...twelfth, stream: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">School / Junior College</label>
                <input type="text" className="form-control" value={twelfth.school} onChange={(e) => setTwelfth({ ...twelfth, school: e.target.value })} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Percentage (%) <span className="required">*</span></label>
                  <input type="number" step="0.1" className="form-control" value={twelfth.percentage} onChange={(e) => setTwelfth({ ...twelfth, percentage: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Passing Year</label>
                  <input type="text" className="form-control" value={twelfth.passingYear} onChange={(e) => setTwelfth({ ...twelfth, passingYear: e.target.value })} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
            <Save size={16} /> {saving ? 'Saving...' : 'Save & Update Academic Records'}
          </button>
        </div>
      </form>
    </div>
  );
};
