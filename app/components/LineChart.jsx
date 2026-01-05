'use client'; // Important: Charts use canvas and need client-side rendering

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import '../styles/charts.scss';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const data = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Revenue',
      data: [65, 78, 66, 92, 85, 105, 120, 115, 135, 142, 155, 170],
      borderColor: 'var(--primary)',
      backgroundColor: 'rgba(108, 242, 194, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: 'var(--primary)',
      pointRadius: 4,
      pointHoverRadius: 6,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: true,
      text: 'Monthly Revenue',
      color: 'var(--text-primary)',
      font: { size: 16, weight: 'bold' },
    },
    tooltip: {
      backgroundColor: 'var(--surface-alt)',
      titleColor: 'var(--text-primary)',
      bodyColor: 'var(--text-muted)',
      borderColor: 'var(--border)',
      borderWidth: 1,
    },
  },
  scales: {
    x: {
      grid: { color: 'var(--border)' },
      ticks: { color: 'var(--text-muted)' },
    },
    y: {
      grid: { color: 'var(--border)' },
      ticks: { color: 'var(--text-muted)' },
      beginAtZero: true,
    },
  },
};

export default function LineChart() {
  return (
    <div className="chart-container">
      <Line data={data} options={options} />
    </div>
  );
}