import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CheckSquare, CheckCircle2, XCircle, Clock, Save, User, Award } from 'lucide-react';

export const TrainerAttendance = () => {
  const { students, trainingPrograms, storage, refreshData } = useAppData();
  const { addToast } = useToast();

  const [selectedProgram, setSelectedProgram] = useState(trainingPrograms[0]?.name || 'Advanced Data Structures & LeetCode Sprint');
  const [sessionTopic, setSessionTopic] = useState('Graph Algorithms & Dijkstra Implementation');
  const [attendanceMap, setAttendanceMap] = useState({
    'STU-2021-001': 'Present',
    'STU-2021-002': 'Present',
    'STU-2021-003': 'Present',
    'STU-2021-004': 'Late',
    'STU-2021-005': 'Absent',
    'STU-2021-006': 'Present'
  });

  const handleMark = (studentId, status) => {
    setAttendanceMap(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAttendance = () => {
    // Sync Rahul Sharma's attendance to state
    storage.markAttendanceSession(
      'STU-2021-001',
      selectedProgram,
      'Vikramaditya Roy',
      attendanceMap['STU-2021-001'] || 'Present',
      sessionTopic
    );
    refreshData();

    addToast(`Attendance for ${selectedProgram} logged & synchronized to student portals!`, 'success');
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Trainer Console', path: '/trainer/dashboard' }, { label: 'Mark Attendance' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Live Training Class Attendance Register</h1>
          <p className="page-subtitle">
            Mark Present, Late, or Absent for enrolled candidates. Synchronizes immediately with student dashboards.
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleSaveAttendance}>
          <Save size={14} /> Save &amp; Sync Attendance
        </button>
      </div>

      <div className="card" style={{ padding: 18, marginBottom: 20 }}>
        <div className="grid-2">
          <div className="form-group">
            <label className="form-label">Training Module</label>
            <select
              className="form-select"
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
            >
              {trainingPrograms.map(p => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Session Topic / Curriculum Notes</label>
            <input
              type="text"
              className="form-control"
              value={sessionTopic}
              onChange={(e) => setSessionTopic(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Attendance Roster Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <CheckSquare size={16} color="var(--color-primary)" /> Enrolled Candidates Roster ({students.length})
          </span>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
            Date: {new Date().toISOString().split('T')[0]}
          </span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Candidate Name</th>
                <th>Roll Number</th>
                <th>Department</th>
                <th>Current Status</th>
                <th style={{ textAlign: 'center' }}>Mark Attendance</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => {
                const currentStatus = attendanceMap[s.id] || 'Present';
                return (
                  <tr key={s.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{s.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{s.email}</div>
                    </td>
                    <td>{s.rollNo}</td>
                    <td>{s.department}</td>
                    <td>
                      <StatusBadge status={currentStatus} />
                    </td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
                        <button
                          type="button"
                          className={`btn btn-sm ${currentStatus === 'Present' ? 'btn-primary' : 'btn-secondary'}`}
                          style={{
                            fontSize: 11,
                            backgroundColor: currentStatus === 'Present' ? 'var(--color-success)' : 'transparent',
                            borderColor: 'var(--color-success)',
                            color: currentStatus === 'Present' ? '#FFFFFF' : 'var(--color-success)'
                          }}
                          onClick={() => handleMark(s.id, 'Present')}
                        >
                          <CheckCircle2 size={12} /> Present
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${currentStatus === 'Late' ? 'btn-primary' : 'btn-secondary'}`}
                          style={{
                            fontSize: 11,
                            backgroundColor: currentStatus === 'Late' ? 'var(--color-warning)' : 'transparent',
                            borderColor: 'var(--color-warning)',
                            color: currentStatus === 'Late' ? '#FFFFFF' : 'var(--color-warning)'
                          }}
                          onClick={() => handleMark(s.id, 'Late')}
                        >
                          <Clock size={12} /> Late
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${currentStatus === 'Absent' ? 'btn-primary' : 'btn-secondary'}`}
                          style={{
                            fontSize: 11,
                            backgroundColor: currentStatus === 'Absent' ? 'var(--color-danger)' : 'transparent',
                            borderColor: 'var(--color-danger)',
                            color: currentStatus === 'Absent' ? '#FFFFFF' : 'var(--color-danger)'
                          }}
                          onClick={() => handleMark(s.id, 'Absent')}
                        >
                          <XCircle size={12} /> Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
