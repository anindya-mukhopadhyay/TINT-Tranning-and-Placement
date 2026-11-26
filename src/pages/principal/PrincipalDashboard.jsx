import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatCard } from '../../components/common/StatCard';
import { DepartmentBarChart } from '../../components/charts/DepartmentBarChart';
import { PlacementDonut } from '../../components/charts/PlacementDonut';
import { Award, TrendingUp, Users, Building2, CheckCircle2, ShieldCheck, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrincipalDashboard = () => {
  return (
    <div>
      <Breadcrumb items={[{ label: 'Principal Office', path: '/principal/dashboard' }, { label: 'Executive Dashboard' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Executive Institutional Placement Governance</h1>
          <p className="page-subtitle">
            Techno International New Town (TINT) • Office of the Principal &amp; Director
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/principal/approvals" className="btn btn-primary btn-sm">
            <ShieldCheck size={14} /> Pending Approvals (2)
          </Link>
          <Link to="/principal/mailbox" className="btn btn-secondary btn-sm">
            <Mail size={14} /> Executive Mailbox
          </Link>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Overall Institutional Placement"
          value="82.6%"
          trend="up"
          trendValue="+6.4%"
          subtext="252 placed of 305 registered"
          icon={TrendingUp}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Highest Offer (Package)"
          value="28.0 LPA"
          subtext="Microsoft India (B.Tech CSE)"
          icon={Award}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Average Engineering CTC"
          value="7.65 LPA"
          subtext="Across 6 engineering branches"
          icon={Award}
          accentColor="var(--color-dark-blue)"
        />
        <StatCard
          title="Visiting Tech Corporates"
          value="48"
          subtext="18 Tier-1 companies hosted"
          icon={Building2}
          accentColor="var(--color-purple)"
        />
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">Department-Wise Performance Benchmark</span>
          </div>
          <div className="card-body">
            <DepartmentBarChart />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Campus-Wide Placement Conversion Distribution</span>
          </div>
          <div className="card-body">
            <PlacementDonut />
          </div>
        </div>
      </div>

      {/* Strategic Actions */}
      <div className="card" style={{ padding: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8, color: 'var(--color-dark-blue)' }}>
          Executive Governance Highlights
        </h3>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
          The 2024–2025 placement season demonstrates strong participation across product engineering and consulting verticals.
          CSE leads with 86.6% placement rate, followed by IT at 84.7% and ECE at 82.1%.
          All corporate drive requests processed via the Opportunity Corridor have been vetted by the TPO Directorate.
        </p>
      </div>
    </div>
  );
};
