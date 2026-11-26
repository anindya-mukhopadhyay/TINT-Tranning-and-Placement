import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  User,
  Shield,
  LogOut,
  Menu,
  GraduationCap,
  Briefcase,
  Compass,
  CheckCircle2
} from 'lucide-react';

export const Topbar = ({ onToggleSidebar, onOpenSearch, onOpenNotifications }) => {
  const { currentRole, currentUser, switchRole, logout } = useAuth();
  const { notifications, mailbox } = useAppData();
  const navigate = useNavigate();

  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const roleMenuRef = useRef(null);
  const profileMenuRef = useRef(null);

  const unreadNotificationsCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target)) {
        setRoleMenuOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
  };

  const allRoles = [
    { id: 'student', label: 'Student (Rahul Sharma)', path: '/student/dashboard', desc: 'B.Tech CSE Final Year' },
    { id: 'head-tpo', label: 'Head TPO (Director)', path: '/tpo/dashboard', desc: 'Training & Placement Head' },
    { id: 'placement-officer', label: 'Placement Officer', path: '/tpo/dashboard', desc: 'Corporate Relations' },
    { id: 'training-officer', label: 'Training Officer', path: '/tpo/training', desc: 'Skill Programs Head' },
    { id: 'hod', label: 'HOD (Computer Science)', path: '/hod/dashboard', desc: 'Department Head' },
    { id: 'faculty', label: 'Faculty / Teacher', path: '/faculty/dashboard', desc: 'Academic Mentor' },
    { id: 'principal', label: 'Principal & Director', path: '/principal/dashboard', desc: 'Executive Institutional Head' },
    { id: 'recruiter', label: 'Recruiter (Microsoft)', path: '/recruiter/dashboard', desc: 'Corporate Talent Partner' },
    { id: 'trainer', label: 'Technical Trainer', path: '/trainer/dashboard', desc: 'DSA & Coding Mentor' },
    { id: 'college-admin', label: 'College Admin', path: '/admin/dashboard', desc: 'Campus System Admin' },
    { id: 'super-admin', label: 'Super Admin', path: '/super-admin/dashboard', desc: 'Enterprise Superadmin' }
  ];

  const handleSelectRole = (r) => {
    switchRole(r.id);
    setRoleMenuOpen(false);
    navigate(r.path);
  };

  return (
    <header className="app-topbar">
      <div className="topbar-left">
        <button
          className="btn btn-ghost btn-icon mobile-sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle Navigation"
        >
          <Menu size={18} />
        </button>

        <div className="topbar-search" onClick={onOpenSearch}>
          <Search size={14} color="var(--color-text-muted)" />
          <span>Search students, jobs, drives...</span>
          <span className="search-shortcut">⌘K</span>
        </div>
      </div>

      <div className="topbar-right">
        {/* Role Switcher Pill Dropdown */}
        <div style={{ position: 'relative' }} ref={roleMenuRef}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            style={{
              borderColor: 'var(--color-primary-subtle)',
              backgroundColor: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              fontWeight: 600
            }}
          >
            <Shield size={13} />
            <span>Switch Role ({currentRole})</span>
            <ChevronDown size={12} />
          </button>

          {roleMenuOpen && (
            <div className="dropdown-menu" style={{ width: 280 }}>
              <div style={{ padding: '6px 10px', fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                Quick Demo Role Switcher
              </div>
              <div style={{ maxHeight: 320, overflowY: 'auto' }}>
                {allRoles.map(r => (
                  <div
                    key={r.id}
                    className="dropdown-item"
                    onClick={() => handleSelectRole(r)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      gap: 2,
                      backgroundColor: currentRole === r.id ? 'var(--color-surface-hover)' : 'transparent'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <span style={{ fontWeight: currentRole === r.id ? 700 : 500, color: currentRole === r.id ? 'var(--color-primary)' : 'inherit' }}>
                        {r.label}
                      </span>
                      {currentRole === r.id && <CheckCircle2 size={13} color="var(--color-primary)" />}
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{r.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          className="topbar-icon-btn"
          onClick={toggleTheme}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications Bell */}
        <button
          className="topbar-icon-btn"
          onClick={onOpenNotifications}
          title="Notifications"
        >
          <Bell size={16} />
          {unreadNotificationsCount > 0 && <span className="notification-dot" />}
        </button>

        {/* User Profile Dropdown */}
        <div style={{ position: 'relative' }} ref={profileMenuRef}>
          <div
            className="user-profile-trigger"
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
          >
            <div className="user-avatar">
              {currentUser.avatar || 'US'}
            </div>
            <div className="user-meta">
              <span className="user-meta-name">{currentUser.name || 'User'}</span>
              <span className="user-meta-role">{currentUser.title || currentUser.role}</span>
            </div>
            <ChevronDown size={13} color="var(--color-text-muted)" />
          </div>

          {profileMenuOpen && (
            <div className="dropdown-menu">
              <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--color-border-subtle)' }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{currentUser.name}</div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{currentUser.email}</div>
              </div>

              {currentRole === 'student' && (
                <Link to="/student/profile" className="dropdown-item" onClick={() => setProfileMenuOpen(false)}>
                  <User size={14} /> My Profile
                </Link>
              )}

              {currentRole === 'head-tpo' && (
                <Link to="/tpo/company-connect" className="dropdown-item" onClick={() => setProfileMenuOpen(false)}>
                  <Compass size={14} /> Opportunity Corridor
                </Link>
              )}

              <Link to="/" className="dropdown-item" onClick={() => setProfileMenuOpen(false)}>
                <GraduationCap size={14} /> CampusOS Public Home
              </Link>

              <div className="dropdown-divider" />

              <div
                className="dropdown-item"
                style={{ color: 'var(--color-danger)' }}
                onClick={() => {
                  setProfileMenuOpen(false);
                  logout();
                  navigate('/login');
                }}
              >
                <LogOut size={14} /> Sign Out
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
