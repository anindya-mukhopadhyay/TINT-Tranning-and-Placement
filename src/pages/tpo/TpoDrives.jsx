import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Calendar, Building2, MapPin, Clock, Users, Plus, CheckCircle2 } from 'lucide-react';

export const TpoDrives = () => {
  const { opportunities, companies } = useAppData();

  const drives = [
    {
      id: 'DRV-01',
      company: 'Microsoft India',
      date: '2024-12-04',
      stage: 'Technical Round 2 (Virtual)',
      venue: 'Online / Microsoft Teams',
      shortlistedCount: 14,
      status: 'In Progress',
      coordinator: 'Prof. Kaushik Das'
    },
    {
      id: 'DRV-02',
      company: 'Deloitte USI',
      date: '2024-12-02',
      stage: 'Versant Communication Assessment',
      venue: 'Computer Center Lab 1 & 2',
      shortlistedCount: 42,
      status: 'Scheduled',
      coordinator: 'Prof. Anirban Mukherjee'
    },
    {
      id: 'DRV-03',
      company: 'Adobe Systems',
      date: '2024-12-10',
      stage: 'Pre-Placement Talk & Coding Slot',
      venue: 'Main College Auditorium',
      shortlistedCount: 120,
      status: 'Confirmed',
      coordinator: 'Dr. Sunipa Sen (HOD CSE)'
    },
    {
      id: 'DRV-04',
      company: 'Tata Consultancy Services',
      date: '2024-11-24',
      stage: 'Final Offer Letter Issuance',
      venue: 'TPO Central Boardroom',
      shortlistedCount: 48,
      status: 'Completed',
      coordinator: 'Prof. Anirban Mukherjee'
    }
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Recruitment Drives' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">On-Campus Recruitment Drives &amp; Slots</h1>
          <p className="page-subtitle">
            Manage company visits, PPT auditorium bookings, lab allocations, and final offer ceremonies.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {drives.map((d) => (
          <div key={d.id} className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-dark-blue)', margin: 0 }}>
                  {d.company}
                </h3>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-primary)', marginTop: 2 }}>
                  {d.stage}
                </div>
              </div>
              <StatusBadge status={d.status} />
            </div>

            <div style={{
              backgroundColor: 'var(--color-surface-subtle)',
              borderRadius: 'var(--radius-sm)',
              padding: '12px 14px',
              fontSize: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              marginBottom: 14
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Calendar size={13} color="var(--color-text-muted)" />
                <span>Date: <strong>{d.date}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={13} color="var(--color-text-muted)" />
                <span>Venue / Lab: <strong>{d.venue}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={13} color="var(--color-text-muted)" />
                <span>Candidates Shortlisted: <strong>{d.shortlistedCount} Students</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={13} color="var(--color-success)" />
                <span>Faculty Coordinator: {d.coordinator}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                View Shortlist
              </button>
              <button className="btn btn-primary btn-sm">
                Manage Slot
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
