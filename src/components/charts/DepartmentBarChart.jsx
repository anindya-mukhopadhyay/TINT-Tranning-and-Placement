import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export const DepartmentBarChart = ({ data = null }) => {
  const chartData = data || [
    { department: 'CSE', eligible: 120, placed: 104, offers: 132 },
    { department: 'IT', eligible: 85, placed: 72, offers: 86 },
    { department: 'ECE', eligible: 95, placed: 78, offers: 89 },
    { department: 'EE', eligible: 70, placed: 48, offers: 52 },
    { department: 'ME', eligible: 65, placed: 40, offers: 44 },
    { department: 'Civil', eligible: 55, placed: 32, offers: 35 }
  ];

  return (
    <div style={{ width: '100%', height: 260 }}>
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border-subtle)" />
          <XAxis dataKey="department" stroke="var(--color-text-muted)" fontSize={11.5} />
          <YAxis stroke="var(--color-text-muted)" fontSize={11.5} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 12
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11.5, paddingTop: 6 }} />
          <Bar dataKey="eligible" name="Eligible Students" fill="#94A3B8" radius={[3, 3, 0, 0]} />
          <Bar dataKey="placed" name="Placed Students" fill="#2563EB" radius={[3, 3, 0, 0]} />
          <Bar dataKey="offers" name="Total Offers" fill="#16A34A" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
