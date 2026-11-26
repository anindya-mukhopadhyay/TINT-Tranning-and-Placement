import React, { useState } from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { useToast } from '../../context/ToastContext';
import { ShieldCheck, CheckCircle2, XCircle, Calendar, MapPin, Users, Award } from 'lucide-react';

export const PrincipalApprovals = () => {
  const { addToast } = useToast();

  const [approvals, setApprovals] = useState([
    {
      id: 'APR-01',
      title: 'Auditorium Booking & Tier-1 Facility: Adobe Systems Drive',
      submittedBy: 'Prof. Anirban Mukherjee (Head TPO)',
      date: '2024-12-10',
      venue: 'Main College Auditorium & Labs 3-4',
      details: 'Requesting allocation of 350-seater main auditorium for Adobe Pre-Placement Talk and 120-seat high-speed computing lab for virtual coding assessment.',
      status: 'Pending Executive Approval'
    },
    {
      id: 'APR-02',
      title: 'Goldman Sachs On-Campus Placement Slot Allocation',
      submittedBy: 'Prof. Anirban Mukherjee (Head TPO)',
      date: '2025-01-14',
      venue: 'Conference Hall A & TPO Boardroom',
      details: 'Goldman Sachs campus interview team requiring 6 parallel interview cubicles and dedicated hospitality arrangements for 12 panel members.',
      status: 'Pending Executive Approval'
    }
  ]);

  const handleDecide = (id, approved) => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status: approved ? 'Approved by Principal' : 'Rejected' } : a));
    addToast(approved ? 'Request approved and signed by Principal Office' : 'Request rejected', approved ? 'success' : 'error');
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Principal Office', path: '/principal/dashboard' }, { label: 'Pending Approvals' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Executive Sanctions &amp; Drive Approvals</h1>
          <p className="page-subtitle">
            Formal institutional approval of campus infrastructure, budget allocations, and tier-1 drive schedules.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {approvals.map((item) => (
          <div key={item.id} className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-dark-blue)', margin: 0 }}>
                  {item.title}
                </h3>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>
                  Submitted by: <strong>{item.submittedBy}</strong>
                </div>
              </div>
              <span className={`badge ${item.status.includes('Approved') ? 'badge-success' : (item.status.includes('Pending') ? 'badge-warning' : 'badge-danger')}`}>
                {item.status}
              </span>
            </div>

            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 14 }}>
              {item.details}
            </p>

            <div style={{
              backgroundColor: 'var(--color-surface-subtle)',
              borderRadius: 'var(--radius-sm)',
              padding: '10px 14px',
              fontSize: 12,
              display: 'flex',
              gap: 20,
              marginBottom: 16
            }}>
              <div><strong>Date:</strong> {item.date}</div>
              <div><strong>Facility:</strong> {item.venue}</div>
            </div>

            {item.status.includes('Pending') && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button className="btn btn-danger btn-sm" onClick={() => handleDecide(item.id, false)}>
                  <XCircle size={14} /> Reject Request
                </button>
                <button className="btn btn-primary btn-sm" onClick={() => handleDecide(item.id, true)}>
                  <CheckCircle2 size={14} /> Sanction &amp; Approve
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
