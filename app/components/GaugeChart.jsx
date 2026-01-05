'use client';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';

ChartJS.register(ArcElement, Tooltip);

const createSegmentedData = (percentage) => {
  const segments = 40; // Total number of segments
  const filledSegments = Math.round((percentage / 100) * segments);
  const data = [];
  const colors = [];
  
  for (let i = 0; i < segments; i++) {
    data.push(1);
    if (i < filledSegments) {
      colors.push('rgba(34, 197, 94, 1)'); // Green for filled
    } else {
      colors.push('rgba(75, 85, 99, 0.2)'); // Gray for empty
    }
  }
  
  return { data, colors };
};

const percentage = 72;
const { data: segmentData, colors } = createSegmentedData(percentage);

const data = {
  datasets: [{
    data: segmentData,
    backgroundColor: colors,
    borderWidth: 2,
    borderColor: 'var(--surface-alt)',
    cutout: '75%',
    rotation: -90,
    circumference: 180,
    borderRadius: 2,
  }]
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { 
    legend: { display: false }, 
    tooltip: { enabled: false } 
  },
};

export default function GaugeChart() {
  return (
    <div className="gauge">
      <Doughnut data={data} options={options} />
      <div className="gauge-value">72</div>
    </div>
  );
}