import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export const SalaryDistributionChart = () => {
  const data = [
    { range: '< 5 LPA', count: 35, avg: 4.2 },
    { range: '5 – 8 LPA', count: 128, avg: 6.8 },
    { range: '8 – 12 LPA', count: 64, avg: 9.5 },
    { range: '12 – 18 LPA', count: 28, avg: 14.5 },
    { range: '18 – 28 LPA', count: 12, avg: 24.0 }
  ];

  return (
    <div style={{ width: '100%', height: 240 }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="salaryGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border-subtle)" />
          <XAxis dataKey="range" stroke="var(--color-text-muted)" fontSize={11} />
          <YAxis stroke="var(--color-text-muted)" fontSize={11} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 12
            }}
          />
          <Area
            type="monotone"
            dataKey="count"
            name="Students Placed"
            stroke="#2563EB"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#salaryGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
