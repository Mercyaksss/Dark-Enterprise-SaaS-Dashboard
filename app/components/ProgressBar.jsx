export default function ProgressBar({ label, value, percentage, color = 'var(--primary)' }) {
  return (
    <div className="progress-bar">
      <div className="progress-label">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="bar-outer">
        <div className="bar-inner" style={{ width: `${percentage}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}