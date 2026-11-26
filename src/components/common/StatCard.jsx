import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export const StatCard = ({
  title,
  value,
  icon: Icon,
  trend = null, // 'up' | 'down' | 'neutral'
  trendValue = null,
  subtext = null,
  accentColor = 'var(--color-primary)',
  onClick = null
}) => {
  return (
    <div className="stat-card" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <div className="stat-card-header">
        <span className="stat-card-title">{title}</span>
        {Icon && (
          <div className="stat-card-icon" style={{ color: accentColor, backgroundColor: `${accentColor}18` }}>
            <Icon size={16} />
          </div>
        )}
      </div>

      <div className="stat-card-body">
        <span className="stat-card-value">{value}</span>
        {trendValue && (
          <span className={`stat-card-trend ${trend || 'neutral'}`}>
            {trend === 'up' && <ArrowUpRight size={13} />}
            {trend === 'down' && <ArrowDownRight size={13} />}
            {trend === 'neutral' && <Minus size={13} />}
            {trendValue}
          </span>
        )}
      </div>

      {subtext && <div className="stat-card-subtext">{subtext}</div>}
    </div>
  );
};
