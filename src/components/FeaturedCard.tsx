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
    <div className="card" style={{ marginBottom: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          INDEKS KUALITAS AIR
        </h3>
        <div style={{
          padding: '4px 12px',
          borderRadius: '16px',
          background: statusBg,
          color: statusColor,
          fontSize: '12px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          {status}
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '16px' }}>
        <span style={{ fontSize: '48px', fontWeight: 700, color: statusColor, lineHeight: 1 }}>
          {score.toFixed(1)}
        </span>
        <span style={{ fontSize: '20px', color: 'var(--text-muted)', fontWeight: 500 }}>
          / 100
        </span>
      </div>

      <div style={{ position: 'relative', width: '100%', height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          width: `${score}%`,
          background: statusColor,
          borderRadius: '4px',
          transition: 'width 1s ease-in-out'
        }}></div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
        <span>0 (Sangat Buruk)</span>
        <span>50 (Sedang)</span>
        <span>100 (Sangat Baik)</span>
      </div>
    </div>
  );
}
