export default function Header() {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '32px'
    }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 600, color: 'var(--text-main)' }}>Live Monitor</h2>
        <p style={{ margin: '4px 0 0', fontSize: '14px', color: 'var(--text-muted)' }}>Data real-time dari sensor kualitas air SmartWater</p>
      </div>
    </header>
  );
}
