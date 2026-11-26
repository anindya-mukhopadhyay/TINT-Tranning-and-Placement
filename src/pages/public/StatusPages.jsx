import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Clock, MailCheck, ArrowRight, Home } from 'lucide-react';

export const EmailVerificationPage = () => (
  <div style={{
    minHeight: '100vh',
    backgroundColor: 'var(--color-bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px'
  }}>
    <div className="card" style={{ maxWidth: 480, width: '100%', padding: 32, textAlign: 'center' }}>
      <div style={{
        width: 52,
        height: 52,
        borderRadius: '50%',
        backgroundColor: 'var(--color-primary-light)',
        color: 'var(--color-primary)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16
      }}>
        <MailCheck size={28} />
      </div>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-dark-blue)', marginBottom: 8 }}>
        Email Verification Required
      </h2>
      <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 24 }}>
        Your institution requires all accounts to verify their MAKAUT or TINT email address before accessing placements and drives.
      </p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        <Link to="/login" className="btn btn-primary">
          Back to Login
        </Link>
        <Link to="/" className="btn btn-secondary">
          Campus Home
        </Link>
      </div>
    </div>
  </div>
);

export const PendingApprovalPage = () => (
  <div style={{
    minHeight: '100vh',
    backgroundColor: 'var(--color-bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px'
  }}>
    <div className="card" style={{ maxWidth: 480, width: '100%', padding: 32, textAlign: 'center' }}>
      <div style={{
        width: 52,
        height: 52,
        borderRadius: '50%',
        backgroundColor: 'var(--color-warning-light)',
        color: 'var(--color-warning)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16
      }}>
        <Clock size={28} />
      </div>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-dark-blue)', marginBottom: 8 }}>
        Account Pending TPO Approval
      </h2>
      <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 24 }}>
        Your student profile and uploaded academic marksheets are currently being audited by the Head TPO / Placement Officer.
        You will receive an internal mailbox alert once approved.
      </p>
      <Link to="/student/dashboard" className="btn btn-primary">
        View Limited Dashboard <ArrowRight size={14} />
      </Link>
    </div>
  </div>
);

export const UnauthorizedPage = () => (
  <div style={{
    minHeight: '100vh',
    backgroundColor: 'var(--color-bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px'
  }}>
    <div className="card" style={{ maxWidth: 480, width: '100%', padding: 32, textAlign: 'center' }}>
      <div style={{
        width: 52,
        height: 52,
        borderRadius: '50%',
        backgroundColor: 'var(--color-danger-light)',
        color: 'var(--color-danger)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16
      }}>
        <ShieldAlert size={28} />
      </div>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-danger)', marginBottom: 8 }}>
        Restricted Portal Access
      </h2>
      <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 24 }}>
        Your current account role does not have administrative privileges to view this section of the ERP.
        Use the Quick Demo Role Switcher in the topbar to test this portal.
      </p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        <Link to="/" className="btn btn-primary">
          <Home size={14} /> Go to CampusOS Home
        </Link>
      </div>
    </div>
  </div>
);
