import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Building2, ShieldCheck, Server, Globe, Cpu, Users, Award } from 'lucide-react';

export const SuperAdminDashboard = () => {
  const colleges = [
    { name: 'Techno International New Town (TINT)', location: 'New Town, Kolkata', code: '102', students: 3200, status: 'Active Production' },
    { name: 'Techno Main Salt Lake (TMSL)', location: 'Salt Lake Sector V, Kolkata', code: '101', students: 4800, status: 'Active Production' },
    { name: 'Netaji Subhash Engineering College (NSEC)', location: 'Garia, Kolkata', code: '109', students: 2900, status: 'Staging' }
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'Super Admin', path: '/super-admin/dashboard' }, { label: 'Multi-Tenant Enterprise Hub' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">CampusOS Global Enterprise Architecture</h1>
          <p className="page-subtitle">
            Multi-Campus Infrastructure Management • Role Permissions Matrix • System Health Monitoring
          </p>
        </div>
        <span className="badge badge-success" style={{ padding: '6px 12px', fontSize: 12 }}>
          <Server size={13} style={{ marginRight: 4 }} /> Cloud Architecture: Healthy
        </span>
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Active Campuses"
          value="3 Colleges"
          subtext="Techno India Group Network"
          icon={Building2}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Total Student Capacity"
          value="10,900"
          subtext="Across all affiliated institutes"
          icon={Users}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Global RBAC Roles"
          value="11 Personas"
          subtext="Enterprise Permission Isolation"
          icon={ShieldCheck}
          accentColor="var(--color-dark-blue)"
        />
        <StatCard
          title="Firebase Backend Layer"
          value="Ready"
          subtext="Firestore schemas mapped"
          icon={Cpu}
          accentColor="var(--color-purple)"
        />
      </div>

      {/* Campuses Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <Building2 size={16} color="var(--color-primary)" /> Registered Institutional Campuses
          </span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Campus / Institution</th>
                <th>MAKAUT Code</th>
                <th>Location</th>
                <th>Student Enrollment</th>
                <th>System Status</th>
              </tr>
            </thead>
            <tbody>
              {colleges.map((col, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600 }}>{col.name}</td>
                  <td>{col.code}</td>
                  <td>{col.location}</td>
                  <td style={{ fontWeight: 600 }}>{col.students.toLocaleString()} Students</td>
                  <td><StatusBadge status={col.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
