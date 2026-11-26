import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import {
  Users,
  Building2,
  Briefcase,
  Layers,
  Award,
  TrendingUp,
  Compass,
  CheckCircle2,
  Calendar,
  Send,
  Plus
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { DepartmentBarChart } from '../../components/charts/DepartmentBarChart';
import { PlacementDonut } from '../../components/charts/PlacementDonut';
import { SalaryDistributionChart } from '../../components/charts/SalaryDistributionChart';
import { StatusBadge } from '../../components/common/StatusBadge';

export const TpoDashboard = () => {
  const { students, opportunities, companies, corridorSubmissions, applications } = useAppData();
  const navigate = useNavigate();

  const totalStudents = 490; // Batch strength
  const verifiedStudents = students.length;
  const placedCount = 252;
  const avgPackage = '7.65 LPA';
  const highestPackage = '28.00 LPA (Microsoft)';
  const activeJobs = opportunities.filter(o => o.status === 'Published').length;
  const pendingCorridor = corridorSubmissions.filter(c => c.status === 'Pending Review').length;

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Training &amp; Placement Command Hub</h1>
          <p className="page-subtitle">
            Techno International New Town (TINT) • Batch 2025 Placement Season Operations
          </p>
        </div>
        <div className="page-actions">
          <Link to="/tpo/company-connect" className="btn btn-secondary btn-sm" style={{ position: 'relative' }}>
            <Compass size={14} /> Opportunity Corridor
            {pendingCorridor > 0 && <span className="badge badge-warning" style={{ fontSize: 10 }}>{pendingCorridor} New</span>}
          </Link>
          <Link to="/tpo/compose" className="btn btn-secondary btn-sm">
            <Send size={14} /> Broadcast Mail
          </Link>
          <Link to="/tpo/opportunities" className="btn btn-primary btn-sm">
            <Plus size={14} /> Post Opportunity
          </Link>
        </div>
      </div>

      {/* Primary KPI Metrics (CRUPT Compact Style) */}
      <div className="grid-4" style={{ marginBottom: 16 }}>
        <StatCard
          title="Placement Rate"
          value="82.6%"
          trend="up"
          trendValue="+6.4% YoY"
          subtext="252 students placed of 305 registered"
          icon={TrendingUp}
          accentColor="var(--color-success)"
          onClick={() => navigate('/tpo/analytics')}
        />
        <StatCard
          title="Highest CTC Package"
          value="28.0 LPA"
          subtext="Microsoft Azure Core SDE"
          icon={Award}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Average Engineering CTC"
          value="7.65 LPA"
          subtext="Median package: 6.80 LPA"
          icon={Award}
          accentColor="var(--color-dark-blue)"
        />
        <StatCard
          title="Active Drives"
          value={activeJobs}
          subtext={`${companies.length} active partner companies`}
          icon={Briefcase}
          accentColor="var(--color-purple)"
          onClick={() => navigate('/tpo/opportunities')}
        />
      </div>

      {/* Secondary KPI Bar */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Verified Students"
          value={totalStudents}
          subtext="Across CSE, IT, ECE, EE, ME, Civil"
          icon={Users}
          onClick={() => navigate('/tpo/students')}
        />
        <StatCard
          title="Total Applications"
          value={applications.length + 420}
          subtext="Across all active on-campus drives"
          icon={Layers}
          onClick={() => navigate('/tpo/applications')}
        />
        <StatCard
          title="Total Offers Rolled"
          value={286}
          subtext="34 students with multiple offers"
          icon={CheckCircle2}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Opportunity Corridor"
          value={corridorSubmissions.length}
          subtext={`${pendingCorridor} pending your approval`}
          icon={Compass}
          accentColor="var(--color-warning)"
          onClick={() => navigate('/tpo/company-connect')}
        />
      </div>

      {/* Main Analytics Row */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* Left: Department-wise Placements */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              Department-Wise Placement Performance
            </span>
            <Link to="/tpo/analytics" style={{ fontSize: 12, fontWeight: 600 }}>
              Deep Dive →
            </Link>
          </div>
          <div className="card-body">
            <DepartmentBarChart />
          </div>
        </div>

        {/* Right: Placement Conversion Donut */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              Batch Placement Distribution Status
            </span>
            <span className="badge badge-primary">Total: 305 Candidates</span>
          </div>
          <div className="card-body">
            <PlacementDonut />
          </div>
        </div>
      </div>

      {/* Secondary Row: Salary Distribution & Inbound Corridor Requests */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Salary Distribution */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              CTC Salary Bracket Distribution
            </span>
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Class of 2025</span>
          </div>
          <div className="card-body">
            <SalaryDistributionChart />
          </div>
        </div>

        {/* Pending Inbound Corridor Submissions */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              <Compass size={16} color="var(--color-primary)" /> Opportunity Corridor Inbox
            </span>
            <Link to="/tpo/company-connect" style={{ fontSize: 12, fontWeight: 600 }}>
              Review Inbound ({pendingCorridor}) →
            </Link>
          </div>
          <div className="card-body" style={{ padding: '8px 16px' }}>
            {corridorSubmissions.slice(0, 3).map((sub) => (
              <div
                key={sub.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  fontSize: 12.5
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontWeight: 700, color: 'var(--color-dark-blue)' }}>{sub.companyName}</span>
                    <StatusBadge status={sub.status} />
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>
                    {sub.role} • CTC: <strong>{sub.ctc}</strong>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
                    Submitted by {sub.hrName} on {sub.submissionDate}
                  </div>
                </div>

                <Link to="/tpo/company-connect" className="btn btn-secondary btn-sm">
                  Review
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
