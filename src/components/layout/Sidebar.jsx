import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import {
  GraduationCap,
  LayoutDashboard,
  User,
  BookOpen,
  FileText,
  FolderCheck,
  Briefcase,
  Layers,
  Sparkles,
  Calendar,
  Mail,
  Bell,
  Building2,
  Users,
  Compass,
  PieChart,
  ClipboardList,
  CheckSquare,
  ShieldCheck,
  Settings,
  Send,
  Building,
  Award,
  Eye,
  LogOut,
  ChevronDown
} from 'lucide-react';

export const Sidebar = ({ isOpen, onClose }) => {
  const { currentRole, currentUser, switchRole, logout } = useAuth();
  const { mailbox, notifications, corridorSubmissions, applications } = useAppData();

  const unreadMailCount = mailbox.filter(m => m.unread && (m.to === currentUser.email || m.recipientRole === currentRole)).length;
  const pendingCorridorCount = corridorSubmissions.filter(c => c.status === 'Pending Review').length;
  const activeAppsCount = applications.length;

  const getNavSections = () => {
    switch (currentRole) {
      case 'student':
        return [
          {
            title: 'Overview',
            items: [
              { label: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard }
            ]
          },
          {
            title: 'Profile & Credentials',
            items: [
              { label: 'My Profile', path: '/student/profile', icon: User },
              { label: 'Academics & Marks', path: '/student/academics', icon: BookOpen },
              { label: 'Resume Manager', path: '/student/resume', icon: FileText },
              { label: 'Document Locker', path: '/student/documents', icon: FolderCheck }
            ]
          },
          {
            title: 'Placement Center',
            items: [
              { label: 'Opportunities', path: '/student/opportunities', icon: Briefcase },
              { label: 'My Applications', path: '/student/applications', icon: Layers, badge: activeAppsCount },
              { label: 'Intelligence (AI)', path: '/student/intelligence', icon: Sparkles, badge: 'Preview' }
            ]
          },
          {
            title: 'Training & Campus Life',
            items: [
              { label: 'Training Programs', path: '/student/training', icon: Award },
              { label: 'Attendance Log', path: '/student/attendance', icon: CheckSquare },
              { label: 'Campus Calendar', path: '/student/calendar', icon: Calendar },
              { label: 'Mailbox', path: '/student/mailbox', icon: Mail, badge: unreadMailCount || null },
              { label: 'Notifications', path: '/student/notifications', icon: Bell }
            ]
          }
        ];

      case 'head-tpo':
      case 'placement-officer':
        return [
          {
            title: 'Command Center',
            items: [
              { label: 'TPO Dashboard', path: '/tpo/dashboard', icon: LayoutDashboard }
            ]
          },
          {
            title: 'Placement Operations',
            items: [
              { label: 'Students Directory', path: '/tpo/students', icon: Users },
              { label: 'Companies Directory', path: '/tpo/companies', icon: Building2 },
              { label: 'Job Opportunities', path: '/tpo/opportunities', icon: Briefcase },
              { label: 'Applications Pool', path: '/tpo/applications', icon: Layers },
              { label: 'Recruitment Drives', path: '/tpo/drives', icon: Calendar },
              { label: 'Opportunity Corridor', path: '/tpo/company-connect', icon: Compass, badge: pendingCorridorCount || null }
            ]
          },
          {
            title: 'Communication & Stats',
            items: [
              { label: 'Training Officer Hub', path: '/tpo/training', icon: Award },
              { label: 'Institutional Mailbox', path: '/tpo/mailbox', icon: Mail, badge: unreadMailCount || null },
              { label: 'Compose Broadcast', path: '/tpo/compose', icon: Send },
              { label: 'Placement Analytics', path: '/tpo/analytics', icon: PieChart },
              { label: 'Audit Reports', path: '/tpo/reports', icon: ClipboardList }
            ]
          }
        ];

      case 'hod':
        return [
          {
            title: 'Department Overview',
            items: [
              { label: 'HOD Dashboard', path: '/hod/dashboard', icon: LayoutDashboard },
              { label: 'Department Students', path: '/hod/students', icon: Users },
              { label: 'Placement Records', path: '/hod/placements', icon: Briefcase }
            ]
          },
          {
            title: 'Academics & Mentoring',
            items: [
              { label: 'Training & Skill Dev', path: '/hod/training', icon: Award },
              { label: 'Internal Mailbox', path: '/hod/mailbox', icon: Mail, badge: unreadMailCount || null },
              { label: 'Department Analytics', path: '/hod/analytics', icon: PieChart }
            ]
          }
        ];

      case 'faculty':
        return [
          {
            title: 'Faculty Portal',
            items: [
              { label: 'Faculty Dashboard', path: '/faculty/dashboard', icon: LayoutDashboard },
              { label: 'Assigned Mentees', path: '/faculty/students', icon: Users },
              { label: 'Training Schedules', path: '/faculty/training', icon: Award },
              { label: 'Attendance Review', path: '/faculty/attendance', icon: CheckSquare },
              { label: 'Faculty Mailbox', path: '/faculty/mailbox', icon: Mail, badge: unreadMailCount || null }
            ]
          }
        ];

      case 'principal':
        return [
          {
            title: 'Executive Office',
            items: [
              { label: 'Executive Dashboard', path: '/principal/dashboard', icon: LayoutDashboard },
              { label: 'College Placements', path: '/principal/placements', icon: Briefcase },
              { label: 'Campus Analytics', path: '/principal/analytics', icon: PieChart },
              { label: 'Pending Approvals', path: '/principal/approvals', icon: ShieldCheck, badge: 2 },
              { label: 'Principal Mailbox', path: '/principal/mailbox', icon: Mail, badge: unreadMailCount || null }
            ]
          }
        ];

      case 'recruiter':
        return [
          {
            title: 'Recruiter Connect',
            items: [
              { label: 'Company Dashboard', path: '/recruiter/dashboard', icon: LayoutDashboard },
              { label: 'Company Profile', path: '/recruiter/company-profile', icon: Building2 },
              { label: 'Active Openings', path: '/recruiter/opportunities', icon: Briefcase },
              { label: 'Submit Opportunity', path: '/recruiter/submit-opportunity', icon: Send },
              { label: 'Submissions Tracker', path: '/recruiter/submissions', icon: Layers },
              { label: 'TPO Mailbox', path: '/recruiter/mailbox', icon: Mail, badge: unreadMailCount || null }
            ]
          }
        ];

      case 'trainer':
        return [
          {
            title: 'Trainer Console',
            items: [
              { label: 'Trainer Dashboard', path: '/trainer/dashboard', icon: LayoutDashboard },
              { label: 'Assigned Programs', path: '/trainer/programs', icon: Award },
              { label: 'Class Schedules', path: '/trainer/classes', icon: Calendar },
              { label: 'Take Attendance', path: '/trainer/attendance', icon: CheckSquare },
              { label: 'Enrolled Students', path: '/trainer/students', icon: Users }
            ]
          }
        ];

      case 'college-admin':
        return [
          {
            title: 'Administration',
            items: [
              { label: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
              { label: 'User Directory', path: '/admin/users', icon: Users },
              { label: 'Student Management', path: '/admin/students', icon: GraduationCap },
              { label: 'Faculty Roster', path: '/admin/faculty', icon: User },
              { label: 'Departments & Courses', path: '/admin/departments', icon: Building },
              { label: 'Roles & Access', path: '/admin/roles', icon: ShieldCheck },
              { label: 'College Settings', path: '/admin/settings', icon: Settings },
              { label: 'Audit Trail', path: '/admin/audit-logs', icon: ClipboardList }
            ]
          }
        ];

      case 'super-admin':
        return [
          {
            title: 'Global Super Admin',
            items: [
              { label: 'Platform Dashboard', path: '/super-admin/dashboard', icon: LayoutDashboard },
              { label: 'Colleges & Campuses', path: '/super-admin/colleges', icon: Building2 },
              { label: 'Global Accounts', path: '/super-admin/users', icon: Users },
              { label: 'Security & Matrix', path: '/super-admin/permissions', icon: ShieldCheck },
              { label: 'Cross-Campus Stats', path: '/super-admin/analytics', icon: PieChart },
              { label: 'System Settings', path: '/super-admin/settings', icon: Settings }
            ]
          }
        ];

      default:
        return [
          {
            title: 'Portal',
            items: [
              { label: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard }
            ]
          }
        ];
    }
  };

  const navSections = getNavSections();

  return (
    <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <Link to="/" className="brand-badge">
          <div className="brand-logo-icon">
            <GraduationCap size={20} />
          </div>
          <div className="brand-info">
            <div className="brand-name">
              Campus<span>OS</span>
            </div>
            <span className="brand-tag">TINT ERP Enterprise</span>
          </div>
        </Link>
      </div>

      <nav className="sidebar-nav">
        {navSections.map((section, sIdx) => (
          <div key={sIdx} className="nav-section">
            <div className="nav-section-title">{section.title}</div>
            {section.items.map((item, iIdx) => {
              const ItemIcon = item.icon;
              return (
                <NavLink
                  key={iIdx}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <div className="nav-item-icon">
                    <ItemIcon size={16} />
                  </div>
                  <span className="nav-item-label">{item.label}</span>
                  {item.badge && (
                    <span className="nav-item-badge badge badge-primary">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontSize: 10, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Active Role</span>
          <div className="portal-switch-pill">
            <ShieldCheck size={11} />
            <span>{currentRole}</span>
          </div>
        </div>
        <Link to="/" className="btn btn-ghost btn-sm" title="Exit to Landing Page" style={{ padding: 4 }}>
          <LogOut size={14} />
        </Link>
      </div>
    </aside>
  );
};
