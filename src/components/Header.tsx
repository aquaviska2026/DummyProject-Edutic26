import styles from './dashboardComponents.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div>
        <h2 className={styles.headerTitle}>Live Monitor</h2>
        <p className={styles.headerSubtitle}>Data real-time dari sensor kualitas air Aquaviska</p>
      </div>
    </header>
  );
}
