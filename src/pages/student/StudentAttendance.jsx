import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CheckSquare, AlertCircle, Award, Calendar, CheckCircle2, XCircle, Clock } from 'lucide-react';

export const StudentAttendance = () => {
  const { studentAttendance, trainingPrograms } = useAppData();

  const sessions = studentAttendance.sessions || [];
  const overall = studentAttendance.overallPercentage || 88.4;

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Attendance Dashboard' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Training Attendance Log &amp; Metrics</h1>
          <p className="page-subtitle">
            Official attendance log synchronized in real-time with technical trainer consoles.
          </p>
        </div>
      </div>

      {/* Attendance KPI Cards */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Overall Attendance"
          value={`${overall}%`}
          subtext={overall >= 85 ? 'Eligible for all Tier-1 drives' : 'Below 85% drive cutoff'}
          icon={Award}
          accentColor={overall >= 85 ? 'var(--color-success)' : 'var(--color-danger)'}
        />
        <StatCard
          title="Total Classes Logged"
          value={studentAttendance.totalClasses || 42}
          subtext="Conducted across 3 training modules"
          icon={Calendar}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Sessions Present"
          value={studentAttendance.present || 37}
          subtext="Verified physical & virtual attendance"
          icon={CheckCircle2}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Late / Absent"
          value={`${studentAttendance.absent || 3} Abs / ${studentAttendance.late || 2} Late`}
          subtext="Late counts as 0.5 attendance"
          icon={AlertCircle}
          accentColor="var(--color-warning)"
        />
      </div>

      {/* Attendance History Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <CheckSquare size={16} color="var(--color-primary)" /> Session-Wise Attendance Roster
          </span>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
            Official Institutional Records (Read-Only)
          </span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date &amp; Time</th>
                <th>Training Program</th>
                <th>Instructor / Trainer</th>
                <th>Attendance Status</th>
                <th>Trainer Remarks</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((sess) => (
                <tr key={sess.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{sess.date}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{sess.time}</div>
                  </td>
                  <td style={{ fontWeight: 500 }}>{sess.program}</td>
                  <td>{sess.trainer}</td>
                  <td>
                    <StatusBadge status={sess.status} />
                  </td>
                  <td style={{ color: 'var(--color-text-secondary)', fontSize: 12 }}>
                    {sess.remarks || 'Recorded'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
