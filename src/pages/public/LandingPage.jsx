import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  GraduationCap,
  Building2,
  Users,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  Sparkles,
  Layers,
  Compass,
  FileCheck,
  ChevronRight
} from 'lucide-react';

export const LandingPage = () => {
  const { switchRole } = useAuth();
  const navigate = useNavigate();

  const handleLaunchRole = (role, path) => {
    switchRole(role);
    navigate(path);
  };

  const portalPersonas = [
    {
      role: 'student',
      title: 'Student Portal',
      desc: 'Build your verified resume, check eligibility, apply to top companies, track interview stages, and attend training.',
      path: '/student/dashboard',
      icon: GraduationCap,
      badge: 'Self-Service'
    },
    {
      role: 'head-tpo',
      title: 'TPO Central Hub',
      desc: 'Manage recruitment drives, review company job posts, verify student credentials, publish shortlisted results, and broadcast messages.',
      path: '/tpo/dashboard',
      icon: Briefcase,
      badge: 'Administration'
    },
    {
      role: 'recruiter',
      title: 'Company Connect / Corridor',
      desc: 'Submit job descriptions directly to the college, define eligibility filters, track TPO approval, and connect with graduating talent.',
      path: '/recruiter/dashboard',
      icon: Compass,
      badge: 'Corporate'
    },
    {
      role: 'hod',
      title: 'Department (HOD) Portal',
      desc: 'Monitor department-wise placement statistics, review student progress, recommend candidates, and coordinate with TPO.',
      path: '/hod/dashboard',
      icon: Users,
      badge: 'Academic'
    },
    {
      role: 'principal',
      title: 'Principal & Executive',
      desc: 'Institutional overview, multi-department placement performance metrics, auditorium booking approvals, and strategic analytics.',
      path: '/principal/dashboard',
      icon: Award,
      badge: 'Executive'
    },
    {
      role: 'trainer',
      title: 'Technical Trainer Portal',
      desc: 'Conduct DSA, aptitude, and communication classes, mark live attendance, and evaluate student readiness.',
      path: '/trainer/dashboard',
      icon: CheckCircle2,
      badge: 'Skill Dev'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F3F6FC', color: 'var(--color-text-primary)' }}>
      {/* Top Navigation */}
      <header style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid var(--color-border)',
        height: 64,
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="brand-logo-icon" style={{ width: 36, height: 36 }}>
            <GraduationCap size={22} />
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--color-dark-blue)', letterSpacing: -0.02 }}>
              Campus<span style={{ color: 'var(--color-primary)' }}>OS</span>
            </div>
            <div style={{ fontSize: 10, color: 'var(--color-text-muted)', fontWeight: 600 }}>
              Techno International New Town (TINT)
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/login" className="btn btn-secondary btn-sm">
            Sign In
          </Link>
          <Link to="/signup" className="btn btn-primary btn-sm">
            Student Registration
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        padding: '56px 24px 40px 24px',
        maxWidth: 1200,
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          backgroundColor: 'var(--color-primary-light)',
          color: 'var(--color-primary)',
          borderRadius: 20,
          padding: '4px 14px',
          fontSize: 12,
          fontWeight: 600,
          marginBottom: 16
        }}>
          <ShieldCheck size={14} /> Official Institutional Placement Management System
        </div>

        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 800,
          color: 'var(--color-dark-blue-deep)',
          lineHeight: 1.15,
          marginBottom: 16,
          letterSpacing: '-0.03em'
        }}>
          One Campus. One Platform. <br />
          <span style={{ color: 'var(--color-primary)' }}>Every Opportunity.</span>
        </h1>

        <p style={{
          fontSize: '1.05rem',
          color: 'var(--color-text-secondary)',
          maxWidth: 680,
          margin: '0 auto 28px auto',
          lineHeight: 1.6
        }}>
          CampusOS centralizes the complete collegiate training and placement lifecycle.
          Connecting students, TPO officers, recruiters, HODs, faculty, and administrators
          with high-precision rule-based eligibility and institutional communication.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => handleLaunchRole('student', '/student/dashboard')}
          >
            Launch Student Portal <ArrowRight size={16} />
          </button>
          <button
            className="btn btn-dark btn-lg"
            onClick={() => handleLaunchRole('head-tpo', '/tpo/dashboard')}
          >
            Launch TPO Command Hub
          </button>
          <button
            className="btn btn-secondary btn-lg"
            onClick={() => handleLaunchRole('recruiter', '/recruiter/dashboard')}
          >
            Company Connect / Corridor
          </button>
        </div>
      </section>

      {/* KPI Numbers Banner */}
      <section style={{ maxWidth: 1140, margin: '0 auto 48px auto', padding: '0 20px' }}>
        <div className="grid-4">
          <div className="card" style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-primary)' }}>92.4%</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)' }}>Batch 2025 Placement Rate</div>
          </div>
          <div className="card" style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-dark-blue)' }}>28.0 LPA</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)' }}>Highest Package (Microsoft)</div>
          </div>
          <div className="card" style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-success)' }}>7.65 LPA</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)' }}>Average Engineering CTC</div>
          </div>
          <div className="card" style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-purple)' }}>140+</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)' }}>Participating Tech Giants</div>
          </div>
        </div>
      </section>

      {/* Role Personas Grid */}
      <section style={{ maxWidth: 1140, margin: '0 auto 64px auto', padding: '0 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-dark-blue)' }}>
            Explore Dedicated Institutional Portals
          </h2>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
            Select any persona below to immediately test its full interactive interface without setup
          </p>
        </div>

        <div className="grid-3">
          {portalPersonas.map((p, idx) => {
            const PIcon = p.icon;
            return (
              <div
                key={idx}
                className="card"
                style={{
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 16,
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{
                      width: 40,
                      height: 40,
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--color-primary-light)',
                      color: 'var(--color-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <PIcon size={20} />
                    </div>
                    <span className="badge badge-primary">{p.badge}</span>
                  </div>

                  <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{p.title}</h3>
                  <p style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{p.desc}</p>
                </div>

                <button
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  onClick={() => handleLaunchRole(p.role, p.path)}
                >
                  <span>Open {p.title}</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid var(--color-border)',
        padding: '24px 32px',
        textAlign: 'center',
        fontSize: 12,
        color: 'var(--color-text-muted)'
      }}>
        <div>Techno International New Town (TINT), Kolkata — MAKAUT Affiliated Enterprise ERP</div>
        <div style={{ marginTop: 4 }}>CampusOS Enterprise Suite • BUILD 1 Prototype Environment</div>
      </footer>
    </div>
  );
};
