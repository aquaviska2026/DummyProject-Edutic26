import styles from './dashboardComponents.module.css';

interface SensorCardProps {
  title: string;
  value: number | string;
  unit: string;
  status: 'Normal' | 'Waspada' | 'Bahaya';
  icon: string;
  description: string;
}

export default function SensorCard({ title, value, unit, status, icon, description }: SensorCardProps) {
  let statusColor = 'var(--status-normal)';
  let statusBg = 'var(--status-normal-bg)';

  if (status === 'Waspada') {
    statusColor = 'var(--status-warning)';
    statusBg = 'var(--status-warning-bg)';
  } else if (status === 'Bahaya') {
    statusColor = 'var(--status-danger)';
    statusBg = 'var(--status-danger-bg)';
  }

  return (
    <div className={`card ${styles.sensorCard}`}>
      <div className={styles.sensorHeader}>
        <div className={styles.sensorIcon}>
          {icon}
        </div>
        <div 
          className={styles.statusBadge}
          style={{ background: statusBg, color: statusColor }}
        >
          <span 
            className={styles.statusDot}
            style={{ background: statusColor }}
          ></span>
          {status}
        </div>
      </div>

      <div>
        <h3 className={styles.sensorTitle}>
          {title}
        </h3>
        <div className={styles.sensorValueContainer}>
          <span className={styles.sensorValue}>{value}</span>
          <span className={styles.sensorUnit}>{unit}</span>
        </div>
        <p className={styles.sensorDescription}>{description}</p>
      </div>
    </div>
  );
}
