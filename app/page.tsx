import { Navbar } from '../components/Navbar';

export default function HomePage() {
  return (
  <>
  <Navbar />
  <main className="container" style={{ paddingTop: 48 }}>
  <div className="badge">Contest concept + prototype</div>
  <h1 style={{ fontSize: 48, lineHeight: 1.05, marginBottom: 12 }}>
  AI treasury + governance intelligence for Mantle.
  </h1>
  <p className="muted" style={{ maxWidth: 760, fontSize: 18 }}>
  Mantle Copilot helps onchain teams understand treasury behavior, summarize proposals,
  surface risks, and generate weekly decision-ready digests.
  </p>
  <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
  <a className="button" href="/dashboard">Open prototype dashboard</a>
  </div>

  <div className="grid grid-3" style={{ marginTop: 32 }}>
  <div className="card">
  <h3>Treasury intelligence</h3>
  <p className="muted">
  Explain outflows, concentration, and spend categories in plain English.
  </p>
  </div>
  <div className="card">
  <h3>Governance briefs</h3>
  <p className="muted">
  Turn proposals into concise summaries with impact context and action points.
  </p>
  </div>
  <div className="card">
  <h3>Weekly digest</h3>
  <p className="muted">
  Generate a single view of what Mantle organizations should care about this week.
  </p>
  </div>
  </div>
  </main>
  </>
  );
  }
