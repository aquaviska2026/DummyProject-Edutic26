import styles from './dashboardComponents.module.css';

export default function FeaturedCard({ score, status }: { score: number, status: string }) {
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
    <div className={`card ${styles.featuredCard}`}>
      <div className={styles.featuredHeader}>
        <h3 className={styles.featuredTitle}>
          INDEKS KUALITAS AIR
        </h3>
        <div 
          className={styles.statusBadge}
          style={{ background: statusBg, color: statusColor }}
        >
          {status}
        </div>
      </div>
      
      <div className={styles.scoreContainer}>
        <span className={styles.scoreValue} style={{ color: statusColor }}>
          {score.toFixed(1)}
        </span>
        <span className={styles.scoreMax}>
          / 100
        </span>
      </div>

      <div className={styles.progressBarContainer}>
        <div 
          className={styles.progressBarFill}
          style={{ width: `${score}%`, background: statusColor }}
        ></div>
      </div>
      
      <div className={styles.progressLabels}>
        <span>0 (Sangat Buruk)</span>
        <span>50 (Sedang)</span>
        <span>100 (Sangat Baik)</span>
      </div>
    </div>
  );
}
