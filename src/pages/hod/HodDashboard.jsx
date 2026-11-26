import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useAppData } from '../../context/AppDataContext';
import { Users, Briefcase, Award, CheckCircle2, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HodDashboard = () => {
  const { students } = useAppData();
  const cseStudents = students.filter(s => s.department === 'CSE');

  return (
    <div>
      <Breadcrumb items={[{ label: 'Department Portal', path: '/hod/dashboard' }, { label: 'HOD (Computer Science)' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Department of Computer Science &amp; Engineering</h1>
          <p className="page-subtitle">
            HOD Placement Portal • Dr. Sunipa Sen • Batch 2025 Performance Overview
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/hod/students" className="btn btn-primary btn-sm">
            <Users size={14} /> Department Students ({cseStudents.length})
          </Link>
          <Link to="/hod/mailbox" className="btn btn-secondary btn-sm">
            <Mail size={14} /> Internal Mailbox
          </Link>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Total CSE Candidates"
          value="120"
          subtext="Graduating B.Tech CSE 2025"
          icon={Users}
        />
        <StatCard
          title="CSE Placement Rate"
          value="86.6%"
          subtext="104 of 120 students placed"
          icon={Award}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Highest Package"
          value="28.0 LPA"
          subtext="Rahul Sharma (Microsoft)"
          icon={Award}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Multiple Offers"
          value="28"
          subtext="TCS Prime + Product Offers"
          icon={CheckCircle2}
          accentColor="var(--color-purple)"
        />
      </div>

      {/* Department Placed Students Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <Users size={16} color="var(--color-primary)" /> CSE Batch 2025 Placement Highlights
          </span>
          <Link to="/hod/students" style={{ fontSize: 12 }}>View All Department Students →</Link>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>CGPA</th>
                <th>Placement Company</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {cseStudents.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.rollNo}</td>
                  <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{s.cgpa}</td>
                  <td>{s.placedCompany || 'Active in Drives'}</td>
                  <td><StatusBadge status={s.placementStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
