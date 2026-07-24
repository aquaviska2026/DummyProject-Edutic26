import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      height: '100vh',
      position: 'fixed',
      top: 0,
      left: 0,
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 0',
      zIndex: 10
    }}>
      <div style={{ padding: '0 24px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
          SW
        </div>
        <div>
          <h1 style={{ fontSize: '16px', fontWeight: 600, margin: 0, color: 'var(--text-main)' }}>SmartWater</h1>
          <p style={{ fontSize: '12px', color: 'var(--primary)', margin: 0 }}>IoT Monitor</p>
        </div>
      </div>

      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none', padding: '0 12px' }}>
          <li style={{ marginBottom: '8px' }}>
            <Link href="/" style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px',
              borderRadius: '8px',
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              fontWeight: 500,
              gap: '12px',
              fontSize: '14px'
            }}>
              <span>📊</span> Live Monitor
            </Link>
          </li>

        </ul>
      </nav>

      <div style={{ padding: '24px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '36px', height: '36px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600' }}>
          A
        </div>
        <div>
          <p style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Admin</p>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>admin@smartwater.local</p>
        </div>
      </div>
    </aside>
  );
}
