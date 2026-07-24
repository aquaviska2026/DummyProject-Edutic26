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
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '8px',
          background: 'var(--background)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px'
        }}>
          {icon}
        </div>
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
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: statusColor,
            display: 'inline-block'
          }}></span>
          {status}
        </div>
      </div>

      <div>
        <h3 style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {title}
        </h3>
        <div style={{ margin: '8px 0 4px', display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <span style={{ fontSize: '32px', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1 }}>
            {value}
          </span>
          <span style={{ fontSize: '16px', color: 'var(--text-muted)', fontWeight: 500 }}>
            {unit}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
          {description}
        </p>
      </div>
    </div>
  );
}
