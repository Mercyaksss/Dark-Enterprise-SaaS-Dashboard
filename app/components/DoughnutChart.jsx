'use client';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';

ChartJS.register(ArcElement, Tooltip);

const data = {
  labels: ['Social App', 'Mobile Web', 'E-commerce'],
  datasets: [{
    data: [720, 450, 300],
    backgroundColor: ['rgba(34, 197, 94, 1)', '#3b82f6', '#f59e0b'],
    borderWidth: 4,
    borderColor: 'var(--surface-alt)',
    borderRadius: 0,
  }]
};

const options = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: { 
    legend: { display: false },
    tooltip: {
      enabled: true,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: 10,
      displayColors: true,
    }
  },
  cutout: '70%',
};

const customers = [
  { name: 'Devon Lane', sales: '8 sold out', avatar: '#8b5cf6', initials: 'D' },
  { name: 'Wade Warren', sales: '4 sold out', avatar: '#3b82f6', initials: 'W' },
  { name: 'Darlene Robertson', sales: '2 sold out', avatar: '#ec4899', initials: 'D' }
];

export default function DoughnutChart() {
  return (
    <>
      <div className="doughnut-wrapper">
        <div className="doughnut">
          <Doughnut data={data} options={options} />
          <div className="doughnut-center">720</div>
        </div>
      </div>
      <div className="doughnut-legend">
        <div><span style={{background:'rgba(34, 197, 94, 1)'}}></span> Social app</div>
        <div><span style={{background:'#3b82f6'}}></span> Mobile Web</div>
        <div><span style={{background:'#f59e0b'}}></span> E-commerce</div>
      </div>
      <div className="customer-list">
        {customers.map((customer, idx) => (
          <div key={idx} className="customer-item">
            <div className="customer-avatar" style={{background: customer.avatar}}>
              {customer.initials}
            </div>
            <div className="customer-info">
              <strong>{customer.name}</strong>
              <small>{customer.sales}</small>
            </div>
            <div className="customer-actions">
              <button className="customer-action-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}