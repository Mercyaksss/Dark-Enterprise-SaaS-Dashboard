const activities = [
  { name: 'Wade Warren', channel: 'Mobile Web', avatar: 'W', color: '#3b82f6' },
  { name: 'Devon Lane', channel: 'Social App', avatar: 'D', color: '#8b5cf6' },
  { name: 'Darlene Robertson', channel: 'E-commerce', avatar: 'D', color: '#ec4899' },
];

export default function ActivityFeed() {
  return (
    <div className="activity-feed">
      <h3>Weekly tasks</h3>
      
      {/* Left Column - Stats and Progress */}
      <div>
        <div className="task-stats">
          <div className="stat-item">
            <div className="stat-value completed">70%</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-value pending">32%</div>
            <div className="stat-label">Pending</div>
          </div>
        </div>
        
        <div className="task-progress">
          <div className="task-progress-header">
            <span>7/10 task completed</span>
          </div>
          <div className="progress">
            <div style={{width:'70%', background:'var(--primary)'}} />
          </div>
        </div>
        
        <div className="task-message">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Your work towards this week awesome!</span>
        </div>
        
        <div className="task-list">
          {activities.map((a, i) => (
            <div key={i} className="task-item">
              <div className="task-avatar" style={{background: a.color}}>{a.avatar}</div>
              <div className="task-info">
                <strong>{a.name}</strong>
                <small>{a.channel}</small>
              </div>
              <div className="task-actions">
                <button className="task-action-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </button>
                <button className="task-action-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Right Column - Calendar */}
      <div className="task-calendar">
        <div className="calendar-header">
          <span>January 2026</span>
          <div className="calendar-nav">
            <button>‹</button>
            <button>›</button>
          </div>
        </div>
        <div className="calendar-days">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
            <div key={i} className={`calendar-day ${i === 4 ? 'active' : ''}`}>
              <span>{day}</span>
              <span>{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}