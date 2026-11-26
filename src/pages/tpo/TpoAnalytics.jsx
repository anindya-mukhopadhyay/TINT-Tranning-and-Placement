import React, { useState } from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { DepartmentBarChart } from '../../components/charts/DepartmentBarChart';
import { PlacementDonut } from '../../components/charts/PlacementDonut';
import { SalaryDistributionChart } from '../../components/charts/SalaryDistributionChart';
import { StatCard } from '../../components/common/StatCard';
import {
  TrendingUp,
  Award,
  Users,
  Briefcase,
  Download,
  Filter
} from 'lucide-react';

export const TpoAnalytics = () => {
  const [selectedBatch, setSelectedBatch] = useState('2025');
  const [selectedDept, setSelectedDept] = useState('All');

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Placement Analytics' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Executive Placement Analytics &amp; Trends</h1>
          <p className="page-subtitle">
            Comprehensive institutional performance analysis across departments, packages, and conversion funnels.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <select
            className="form-select"
            style={{ width: 'auto' }}
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
          >
            <option value="2025">Batch 2025 (Current)</option>
            <option value="2024">Batch 2024 (Historical)</option>
            <option value="2023">Batch 2023 (Historical)</option>
          </select>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard
          title="Total Offers Ratio"
          value="1.14"
          subtext="286 total offers for 252 placed students"
          icon={TrendingUp}
          accentColor="var(--color-success)"
        />
        <StatCard
          title="Median Engineering CTC"
          value="6.80 LPA"
          subtext="Top 20% average: 16.4 LPA"
          icon={Award}
          accentColor="var(--color-primary)"
        />
        <StatCard
          title="Core Placement Ratio"
          value="74.2%"
          subtext="CSE / IT / ECE combined placement"
          icon={Users}
          accentColor="var(--color-dark-blue)"
        />
        <StatCard
          title="Tier-1 Recruitment Rate"
          value="24.8%"
          subtext="Packages above 12.0 LPA"
          icon={Briefcase}
          accentColor="var(--color-purple)"
        />
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">Department-Wise Placement vs Eligibility</span>
          </div>
          <div className="card-body">
            <DepartmentBarChart />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Placement Conversion Share</span>
          </div>
          <div className="card-body">
            <PlacementDonut />
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <span className="card-title">Salary Distribution Breakdown (LPA Ranges)</span>
        </div>
        <div className="card-body">
          <SalaryDistributionChart />
        </div>
      </div>
    </div>
  );
};
