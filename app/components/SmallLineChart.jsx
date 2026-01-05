'use client';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Filler,
} from 'chart.js';

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Filler);

const data = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    data: [120, 150, 180, 140, 200, 220, 182],
    borderColor: 'rgba(34, 197, 94, 1)',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    tension: 0.4,
    pointRadius: 4,
    pointBackgroundColor: 'rgba(34, 197, 94, 1)',
    pointBorderColor: '#fff',
    pointBorderWidth: 2,
    pointHoverRadius: 6,
    fill: true,
    borderWidth: 2,
  }]
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { 
    legend: { display: false }, 
    tooltip: { 
      enabled: true,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: 8,
      displayColors: false,
      callbacks: {
        title: () => '',
        label: (context) => `${context.parsed.y}K`
      }
    } 
  },
  scales: { 
    x: { 
      display: true,
      grid: { display: false },
      ticks: { 
        color: 'rgba(156, 163, 175, 0.6)',
        font: { size: 10 }
      },
      border: { display: false }
    }, 
    y: { 
      display: true,
      grid: { 
        color: 'rgba(156, 163, 175, 0.1)',
        drawBorder: false
      },
      ticks: { 
        color: 'rgba(156, 163, 175, 0.6)',
        font: { size: 10 },
        callback: (value) => `${value}`
      },
      border: { display: false }
    } 
  },
  interaction: {
    intersect: false,
    mode: 'index'
  }
};

export default function SmallLineChart({ value = '182K' }) {
  return <Line data={data} options={options} />;
}