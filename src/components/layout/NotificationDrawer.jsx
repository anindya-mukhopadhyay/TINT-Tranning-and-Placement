import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { X, Check, Bell, Calendar, Briefcase, AlertTriangle, ExternalLink } from 'lucide-react';

export const NotificationDrawer = ({ isOpen, onClose }) => {
  const { notifications, storage, refreshData } = useAppData();
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();

  if (!isOpen) return null;

  const filtered = notifications.filter(n => {
    if (activeTab === 'unread') return n.unread;
    if (activeTab === 'drives') return n.category.includes('Opportunity') || n.category.includes('Interview');
    return true;
  });

  const handleMarkAllRead = () => {
    const db = storage.getDatabase();
    if (db.notifications) {
      db.notifications.forEach(n => n.unread = false);
      storage.saveDatabase(db);
      refreshData();
    }
  };

  const handleItemClick = (n) => {
    if (n.link) {
      navigate(n.link);
      onClose();
    }
  };

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--color-border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bell size={18} color="var(--color-primary)" />
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Notifications Center</h3>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {/* Tab filters */}
        <div style={{
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--color-border-subtle)',
          backgroundColor: 'var(--color-surface-subtle)'
        }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className={`btn btn-sm ${activeTab === 'all' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setActiveTab('all')}
            >
              All
            </button>
            <button
              className={`btn btn-sm ${activeTab === 'unread' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setActiveTab('unread')}
            >
              Unread
            </button>
            <button
              className={`btn btn-sm ${activeTab === 'drives' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setActiveTab('drives')}
            >
              Drives & Tests
            </button>
          </div>

          <button
            className="btn btn-ghost btn-sm"
            style={{ fontSize: 11 }}
            onClick={handleMarkAllRead}
          >
            Mark all read
          </button>
        </div>

        {/* List of notifications */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '10px 14px' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '36px 14px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              No notifications to display.
            </div>
          ) : (
            filtered.map(n => (
              <div
                key={n.id}
                onClick={() => handleItemClick(n)}
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: n.unread ? 'var(--color-primary-light)' : 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  marginBottom: 8,
                  cursor: n.link ? 'pointer' : 'default',
                  transition: 'transform var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span className="badge badge-neutral" style={{ fontSize: 10 }}>{n.category}</span>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{n.time}</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--color-text-primary)', marginBottom: 2 }}>
                  {n.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
                  {n.message}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
