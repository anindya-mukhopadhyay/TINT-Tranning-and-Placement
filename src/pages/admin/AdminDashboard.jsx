import React, { useState } from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { Users, GraduationCap, Building, ShieldCheck, Plus, Settings, ClipboardList, Key } from 'lucide-react';

export const AdminDashboard = () => {
  const { addToast } = useToast();
  const [userModalOpen, setUserModalOpen] = useState(false);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'faculty',
    department: 'CSE'
  });

  const handleCreateUser = (e) => {
    e.preventDefault();
    setUserModalOpen(false);
    addToast(`New user account created for ${newUser.name} (${newUser.role})! Temporary credentials issued.`, 'success');
  };

  const usersList = [
    { name: 'Dr. Debabrata Roy', email: 'principal@tint.edu.in', role: 'Principal', dept: 'Executive', status: 'Active' },
    { name: 'Prof. Anirban Mukherjee', email: 'tpo.head@tint.edu.in', role: 'Head TPO', dept: 'T&P Directorate', status: 'Active' },
    { name: 'Dr. Sunipa Sen', email: 'hod.cse@tint.edu.in', role: 'HOD', dept: 'CSE', status: 'Active' },
    { name: 'Prof. Kaushik Das', email: 'faculty.cse@tint.edu.in', role: 'Faculty', dept: 'CSE', status: 'Active' },
    { name: 'Vikramaditya Roy', email: 'trainer.python@tint.edu.in', role: 'Trainer', dept: 'Skill Cell', status: 'Active' },
    { name: 'Rahul Sharma', email: 'rahul.sharma@tint.edu.in', role: 'Student', dept: 'CSE', status: 'Active' }
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'Administration', path: '/admin/dashboard' }, { label: 'College Admin Hub' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">College Administration &amp; System Governance</h1>
          <p className="page-subtitle">
            Techno International New Town (TINT) • User directory, roles, departments, and security audit logs.
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setUserModalOpen(true)}>
          <Plus size={14} /> Provision New Account
        </button>
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Total Registered Users"
          value="524"
          subtext="Students, faculty & administration"
          icon={Users}
        />
        <StatCard
          title="Academic Departments"
          value="6 Branches"
          subtext="B.Tech, M.Tech, MCA programs"
          icon={Building}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Security Matrix"
          value="11 Roles"
          subtext="RBAC access control configured"
          icon={ShieldCheck}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="System Audit Logs"
          value="1,420 Events"
          subtext="All actions digitally signed"
          icon={ClipboardList}
          accentColor="var(--color-purple)"
        />
      </div>

      {/* User Roster */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <span className="card-title">
            <Users size={16} color="var(--color-primary)" /> Institutional Accounts Directory
          </span>
          <button className="btn btn-secondary btn-sm" onClick={() => setUserModalOpen(true)}>
            + Add User
          </button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Account Name</th>
                <th>Official Email</th>
                <th>Assigned Role</th>
                <th>Department</th>
                <th>Account Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map((u, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span className="badge badge-primary">{u.role}</span></td>
                  <td>{u.dept}</td>
                  <td><StatusBadge status={u.status} /></td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => addToast(`Password reset link dispatched to ${u.email}`, 'info')}
                    >
                      <Key size={12} /> Reset Key
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Account Provision Modal */}
      {userModalOpen && (
        <Modal
          isOpen={userModalOpen}
          onClose={() => setUserModalOpen(false)}
          title="Provision Institutional User Account"
          maxWidth={500}
        >
          <form onSubmit={handleCreateUser}>
            <div className="form-group">
              <label className="form-label">Full Name <span className="required">*</span></label>
              <input
                type="text"
                className="form-control"
                required
                placeholder="e.g. Dr. Alok Kumar"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Official College Email (.edu.in) <span className="required">*</span></label>
              <input
                type="email"
                className="form-control"
                required
                placeholder="alok.kumar@tint.edu.in"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Access Role</label>
                <select
                  className="form-select"
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                  <option value="faculty">Faculty / Placement Coordinator</option>
                  <option value="hod">HOD (Department Head)</option>
                  <option value="placement-officer">Placement Officer</option>
                  <option value="trainer">Technical Trainer</option>
                  <option value="college-admin">College Administrator</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Department</label>
                <select
                  className="form-select"
                  value={newUser.department}
                  onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                >
                  <option value="CSE">Computer Science &amp; Engg</option>
                  <option value="IT">Information Technology</option>
                  <option value="ECE">Electronics &amp; Comm</option>
                  <option value="EE">Electrical Engg</option>
                  <option value="ME">Mechanical Engg</option>
                  <option value="Central">Central Placement Cell</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setUserModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Create &amp; Issue Credentials
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
