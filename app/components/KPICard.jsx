'use client';
import Icon from './Icon';
// import '../styles/kpicard.scss';

export default function KPICard({ title, value, change, trend = 'up' }) {
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <h3>{title}</h3>
        <Icon name="TrendingUp" size={24} color={trend === 'up' ? 'var(--primary)' : 'var(--danger)'} />
      </div>
      <div className="kpi-value">{value}</div>
      <div className={`kpi-change ${trend}`}>
        {trend === 'up' ? '↑' : '↓'} {change}
      </div>
      <small>View chart</small>
    </div>
  );
}