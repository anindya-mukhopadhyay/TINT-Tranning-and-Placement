import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Bell, CheckCircle2, Clock, Filter, Trash2, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export const StudentNotifications = () => {
  const { notifications, storage, refreshData } = useAppData();
  const { addToast } = useToast();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Interview Schedule', 'New Opportunity', 'Attendance Warning', 'Selection'];

  const filtered = notifications.filter(n => {
    if (activeCategory === 'All') return true;
    return n.category === activeCategory;
  });

  const handleMarkAllRead = () => {
    const db = storage.getDatabase();
    if (db.notifications) {
      db.notifications.forEach(n => n.unread = false);
      storage.saveDatabase(db);
      refreshData();
      addToast('All notifications marked as read', 'success');
    }
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Notification Center' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Campus Notifications &amp; Alerts</h1>
          <p className="page-subtitle">
            Time-sensitive alerts regarding drive deadlines, interview call letters, and attendance warnings.
          </p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={handleMarkAllRead}>
          <Check size={14} /> Mark All as Read
        </button>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto', paddingBottom: 4 }}>
        {categories.map((cat, idx) => (
          <button
            key={idx}
            className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <Bell size={16} color="var(--color-primary)" /> Alert Feed ({filtered.length})
          </span>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
            Unread: {notifications.filter(n => n.unread).length}
          </span>
        </div>
        <div className="card-body" style={{ padding: '8px 18px' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '36px 14px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              No notifications matching this category.
            </div>
          ) : (
            filtered.map((n) => (
              <div
                key={n.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 16,
                  padding: '14px 0',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  backgroundColor: n.unread ? 'var(--color-surface-subtle)' : 'transparent'
                }}
              >
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: n.category.includes('Warning') ? 'var(--color-danger-light)' : 'var(--color-primary-light)',
                    color: n.category.includes('Warning') ? 'var(--color-danger)' : 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Bell size={16} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--color-text-primary)' }}>
                        {n.title}
                      </span>
                      {n.unread && <span className="badge badge-primary">New</span>}
                      <span className="badge badge-neutral" style={{ fontSize: 10.5 }}>{n.category}</span>
                    </div>
                    <p style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', marginTop: 4, lineHeight: 1.4 }}>
                      {n.message}
                    </p>
                    {n.link && (
                      <Link to={n.link} style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-primary)', marginTop: 4, display: 'inline-block' }}>
                        Open Linked View →
                      </Link>
                    )}
                  </div>
                </div>

                <div style={{ fontSize: 11.5, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                  {n.time}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
