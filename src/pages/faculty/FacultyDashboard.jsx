import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatCard } from '../../components/common/StatCard';
import { useAppData } from '../../context/AppDataContext';
import { Users, Award, CheckCircle2, Calendar, Mail, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FacultyDashboard = () => {
  const { students } = useAppData();
  const mentees = students.slice(0, 4);

  return (
    <div>
      <Breadcrumb items={[{ label: 'Faculty Portal', path: '/faculty/dashboard' }, { label: 'Mentor Dashboard' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Faculty Mentorship &amp; Academic Placement Portal</h1>
          <p className="page-subtitle">
            Prof. Kaushik Das • Assistant Professor &amp; Placement Coordinator (CSE)
          </p>
        </div>
        <Link to="/faculty/mailbox" className="btn btn-secondary btn-sm">
          <Mail size={14} /> Faculty Mailbox
        </Link>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <StatCard
          title="Assigned Mentees"
          value="24 Students"
          subtext="B.Tech CSE Semester 7"
          icon={Users}
        />
        <StatCard
          title="Mentee Placement Rate"
          value="88.0%"
          subtext="21 mentees placed so far"
          icon={Award}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Training Readiness"
          value="92.4%"
          subtext="Average attendance in coding bootcamp"
          icon={CheckCircle2}
          accentColor="var(--color-primary)"
        />
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <Users size={16} color="var(--color-primary)" /> Assigned Final Year Mentees
          </span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>CGPA</th>
                <th>Placement Progress</th>
                <th>Mentorship Notes</th>
              </tr>
            </thead>
            <tbody>
              {mentees.map(m => (
                <tr key={m.id}>
                  <td style={{ fontWeight: 600 }}>{m.name}</td>
                  <td>{m.rollNo}</td>
                  <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{m.cgpa}</td>
                  <td>{m.placedCompany || 'Shortlisted in 2 companies'}</td>
                  <td style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                    High performance in system design. Ready for Tier-1.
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
