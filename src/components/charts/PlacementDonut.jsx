import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export const PlacementDonut = ({ data = null }) => {
  const chartData = data || [
    { name: 'Placed (Single Offer)', value: 184, color: '#2563EB' },
    { name: 'Placed (Multiple Offers)', value: 68, color: '#16A34A' },
    { name: 'Under Assessment', value: 72, color: '#F59E0B' },
    { name: 'Yet to be Placed', value: 46, color: '#E2E8F0' }
  ];

  return (
    <div style={{ width: '100%', height: 240, position: 'relative' }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 12
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{
        position: 'absolute',
        top: '44%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        pointerEvents: 'none'
      }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--color-primary)' }}>82.6%</div>
        <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>Conversion</div>
      </div>
    </div>
  );
};
