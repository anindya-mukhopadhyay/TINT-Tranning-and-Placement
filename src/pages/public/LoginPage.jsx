import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { GraduationCap, ShieldCheck, ArrowRight, Lock, Mail, CheckCircle2 } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('rahul.sharma@tint.edu.in');
  const [password, setPassword] = useState('campusos123');
  const [selectedRole, setSelectedRole] = useState('student');
  const [loading, setLoading] = useState(false);

  const demoAccounts = [
    { role: 'student', label: 'Student', email: 'rahul.sharma@tint.edu.in', path: '/student/dashboard' },
    { role: 'head-tpo', label: 'Head TPO', email: 'tpo.head@tint.edu.in', path: '/tpo/dashboard' },
    { role: 'recruiter', label: 'Recruiter', email: 'priya.nambiar@microsoft.com', path: '/recruiter/dashboard' },
    { role: 'hod', label: 'HOD (CSE)', email: 'hod.cse@tint.edu.in', path: '/hod/dashboard' },
    { role: 'principal', label: 'Principal', email: 'principal@tint.edu.in', path: '/principal/dashboard' },
    { role: 'trainer', label: 'Trainer', email: 'trainer.python@tint.edu.in', path: '/trainer/dashboard' },
    { role: 'college-admin', label: 'College Admin', email: 'admin@tint.edu.in', path: '/admin/dashboard' }
  ];

  const handleSelectDemo = (demo) => {
    setSelectedRole(demo.role);
    setEmail(demo.email);
    setPassword('campusos123');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      login(selectedRole);
      addToast(`Signed in successfully as ${selectedRole.toUpperCase()}`, 'success');
      const target = demoAccounts.find(d => d.role === selectedRole);
      navigate(target ? target.path : '/student/dashboard');
    }, 300);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        {/* Brand header */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{
            display: 'inline-flex',
            width: 48,
            height: 48,
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-dark-blue))',
            color: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 12,
            boxShadow: '0 4px 10px rgba(37, 99, 235, 0.25)'
          }}>
            <GraduationCap size={28} />
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-dark-blue)' }}>
            Sign In to CampusOS
          </h2>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 4 }}>
            Techno International New Town (TINT) ERP Portal
          </p>
        </div>

        {/* Card */}
        <div className="card" style={{ padding: 28, boxShadow: 'var(--shadow-dropdown)' }}>
          {/* Quick Demo Selector */}
          <div style={{ marginBottom: 20 }}>
            <label className="form-label" style={{ fontSize: 11.5, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              1-Click Role-Based Demo Login
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 6 }}>
              {demoAccounts.slice(0, 4).map(d => (
                <button
                  type="button"
                  key={d.role}
                  className={`btn btn-sm ${selectedRole === d.role ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ fontSize: 11, padding: '4px 6px' }}
                  onClick={() => handleSelectDemo(d)}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginTop: 6 }}>
              {demoAccounts.slice(4).map(d => (
                <button
                  type="button"
                  key={d.role}
                  className={`btn btn-sm ${selectedRole === d.role ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ fontSize: 11, padding: '4px 6px' }}
                  onClick={() => handleSelectDemo(d)}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">
                Official College Email / Username <span className="required">*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  type="email"
                  className="form-control"
                  style={{ paddingLeft: 34 }}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@tint.edu.in"
                />
              </div>
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <label className="form-label" style={{ margin: 0 }}>
                  Password <span className="required">*</span>
                </label>
                <Link to="/forgot-password" style={{ fontSize: 11.5, color: 'var(--color-primary)' }}>
                  Forgot password?
                </Link>
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  type="password"
                  className="form-control"
                  style={{ paddingLeft: 34 }}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, fontSize: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked /> Remember this device
              </label>
              <span className="badge badge-primary">Role: {selectedRole}</span>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '10px 0', fontSize: 14 }}
              disabled={loading}
            >
              {loading ? 'Authenticating...' : 'Sign In to CampusOS'} <ArrowRight size={15} />
            </button>
          </form>

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--color-border-subtle)', textAlign: 'center', fontSize: 12.5 }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>Are you a graduating student without an account? </span>
            <Link to="/signup" style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
              Create Account
            </Link>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 18, fontSize: 11.5, color: 'var(--color-text-muted)' }}>
          <Link to="/" style={{ color: 'var(--color-text-secondary)' }}>← Back to Public Portal</Link>
        </div>
      </div>
    </div>
  );
};
