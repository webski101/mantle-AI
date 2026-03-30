export function Navbar() {
  return (
  <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
  <div
  className="container"
  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
  >
  <strong>Mantle Copilot</strong>
  <nav style={{ display: 'flex', gap: 16 }}>
  <a href="/">Home</a>
  <a href="/dashboard">Dashboard</a>
  </nav>
  </div>
  </div>
  );
  }
