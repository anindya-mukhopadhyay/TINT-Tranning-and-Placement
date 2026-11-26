import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, MapPin, Tag } from 'lucide-react';

export const StudentCalendar = () => {
  const { calendarEvents } = useAppData();
  const [viewMode, setViewMode] = useState('month'); // 'month' | 'week' | 'day'

  // Mock days for Dec 2024 / Nov 2024 calendar
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const calendarDays = [
    { num: 27, other: true, events: [] },
    { num: 28, other: true, events: [] },
    { num: 29, other: true, events: [] },
    { num: 30, other: true, events: [] },
    { num: 1, other: false, events: [] },
    { num: 2, other: false, events: [{ id: '1', title: 'Deloitte Versant Test', time: '2:00 PM', type: 'assessment' }] },
    { num: 3, other: false, events: [] },
    { num: 4, other: false, events: [{ id: '2', title: 'Microsoft Tech Round 2', time: '10:30 AM', type: 'interview' }] },
    { num: 5, other: false, events: [] },
    { num: 6, other: false, events: [{ id: '3', title: 'Mock HR Bootcamp', time: '3:00 PM', type: 'training' }] },
    { num: 7, other: false, events: [] },
    { num: 8, other: false, events: [] },
    { num: 9, other: false, events: [] },
    { num: 10, other: false, events: [{ id: '4', title: 'Adobe PPT Drive', time: '11:00 AM', type: 'drive' }] },
    { num: 11, other: false, events: [] },
    { num: 12, other: false, events: [] },
    { num: 13, other: false, events: [] },
    { num: 14, other: false, events: [] },
    { num: 15, other: false, events: [{ id: '5', title: 'TCS Offer Verification Deadline', time: '5:00 PM', type: 'deadline' }] },
    { num: 16, other: false, events: [] },
    { num: 17, other: false, events: [] },
    { num: 18, other: false, events: [] },
    { num: 19, other: false, events: [] },
    { num: 20, other: false, events: [] },
    { num: 21, other: false, events: [] },
    { num: 22, other: false, events: [] },
    { num: 23, other: false, events: [] },
    { num: 24, other: false, events: [] },
    { num: 25, other: false, events: [] },
    { num: 26, other: false, events: [] },
    { num: 27, other: false, events: [] },
    { num: 28, other: false, events: [] },
    { num: 29, other: false, events: [] },
    { num: 30, other: false, events: [] },
    { num: 31, other: false, events: [] }
  ];

  const getEventBadgeColor = (type) => {
    switch (type) {
      case 'interview': return { bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' };
      case 'drive': return { bg: '#F3E8FF', text: '#7C3AED', border: '#DDD6FE' };
      case 'training': return { bg: '#DCFCE7', text: '#15803D', border: '#BBF7D0' };
      case 'assessment': return { bg: '#FEF3C7', text: '#B45309', border: '#FDE68A' };
      case 'deadline': return { bg: '#FEE2E2', text: '#B91C1C', border: '#FECACA' };
      default: return { bg: '#F1F5F9', text: '#475569', border: '#E2E8F0' };
    }
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Placement Calendar' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Placement &amp; Academic Calendar</h1>
          <p className="page-subtitle">
            Synchronized timeline of recruitment drives, technical interviews, and training sessions.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className={`btn btn-sm ${viewMode === 'month' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('month')}
          >
            Month
          </button>
          <button
            className={`btn btn-sm ${viewMode === 'week' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('week')}
          >
            Week
          </button>
          <button
            className={`btn btn-sm ${viewMode === 'day' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('day')}
          >
            Day
          </button>
        </div>
      </div>

      {/* Calendar Month Header */}
      <div className="card" style={{ padding: '14px 18px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <CalendarIcon size={18} color="var(--color-primary)" />
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: 'var(--color-dark-blue)' }}>
              December 2024 (Batch 2025 Drives)
            </h3>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-secondary btn-icon"><ChevronLeft size={14} /></button>
            <button className="btn btn-secondary btn-icon"><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="calendar-grid">
        {daysOfWeek.map((day, idx) => (
          <div key={idx} className="calendar-day-header">
            {day}
          </div>
        ))}
        {calendarDays.map((day, dIdx) => (
          <div key={dIdx} className={`calendar-cell ${day.other ? 'other-month' : ''}`}>
            <span className="calendar-date-num">{day.num}</span>
            {day.events.map((ev, eIdx) => {
              const colors = getEventBadgeColor(ev.type);
              return (
                <div
                  key={eIdx}
                  className="calendar-event-tag"
                  style={{
                    backgroundColor: colors.bg,
                    color: colors.text,
                    border: `1px solid ${colors.border}`
                  }}
                  title={`${ev.title} (${ev.time})`}
                >
                  <strong>{ev.time}</strong> {ev.title}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
