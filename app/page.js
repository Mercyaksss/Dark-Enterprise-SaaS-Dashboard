// app/page.js - Updated Dashboard with exact bento layout

import KPICard from './components/KPICard';
import SmallLineChart from './components/SmallLineChart';
import ProgressBar from './components/ProgressBar';
import BarChart from './components/BarChart';
import GaugeChart from './components/GaugeChart';
import DoughnutChart from './components/DoughnutChart';
import ActivityFeed from './components/ActivityFeed';
import './styles/dashboard.scss';

export default function Dashboard() {
  return (
    <div className="bento-grid">
      {/* Total Sales - Hero */}
      <div className="bento-card hero-card">
        <h2>Total sales</h2>
        <div className="primary-value">1,200K.</div>
        <div className="growth">â†‘ 7.2%</div>
        <div className="cta">View chart</div>
      </div>

      {/* Visitor Online */}
      <div className="bento-card visitor-card">
        <h3>Visitor online</h3>
        <div className="visitor-value">182K</div>
        <div className="chart-container">
          <SmallLineChart />
        </div>
      </div>

      {/* Market Share */}
      <div className="bento-card market-card">
        <h3>Market Share</h3>
        <div className="progress-list">
          <ProgressBar label="TikTok" percentage={40} color="#ff6b6b" />
          <ProgressBar label="Instagram" percentage={70} color="var(--primary)" />
          <ProgressBar label="YouTube" percentage={25} color="var(--secondary)" />
        </div>
        <div className="cta">View</div>
      </div>

      {/* Revenue */}
      <div className="bento-card revenue-card">
        <div className="revenue-header">
          <h3>Revenue</h3>
          <div className="current-value">$320</div>
        </div>
        <div className="chart-container">
          <BarChart />
        </div>
        <small>Weekly</small>
      </div>

      {/* Retention Rate */}
      <div className="bento-card gauge-card">
        <h3>Retention rate</h3>
        <div className="chart-container">
          <GaugeChart />
        </div>
        <small>Weekly</small>
      </div>

      {/* Top Customers */}
      <div className="bento-card doughnut-card">
        <h3>Top customers</h3>
        <div className="chart-container">
          <DoughnutChart />
        </div>
        <small>Weekly</small>
      </div>

      {/* Weekly Tasks */}
      <div className="bento-card activity-card">
        <ActivityFeed />
      </div>
    </div>
  );
}