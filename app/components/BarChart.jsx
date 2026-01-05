'use client';

import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const data = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      data: [180, 220, 240, 260, 320, 200, 190],
      backgroundColor: (context) => {
        const index = context.dataIndex;
        return index === 4 ? 'rgba(34, 197, 94, 1)' : 'rgba(75, 85, 99, 0.3)';
      },
      borderRadius: 8,
      borderSkipped: false,
      barPercentage: 0.7,
      categoryPercentage: 0.8,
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
    tooltip: {
      enabled: true,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: 10,
      displayColors: false,
      callbacks: {
        title: () => '',
        label: (context) => `$${context.parsed.y}`
      }
    },
  },
  scales: {
    x: {
      grid: { 
        display: false,
        drawBorder: false
      },
      ticks: { 
        color: 'rgba(156, 163, 175, 0.6)',
        font: { size: 10 }
      },
      border: { display: false }
    },
    y: {
      display: false,
      grid: { 
        display: false 
      },
      beginAtZero: true,
    },
  },
};

export default function BarChart() {
  return <Bar data={data} options={options} />;
}