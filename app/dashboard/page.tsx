import { Navbar } from '../../components/Navbar';
import { AskCopilot } from '../../components/AskCopilot';
import {
generateWeeklyDigest,
summarizeGovernance,
summarizeTreasury,
type Proposal,
type TreasuryTx
} from '../../lib/analysis';

const txs: TreasuryTx[] = [
{
id: '1',
counterparty: 'Core Contributor Wallet',
category: 'Operations',
amountUsd: 42000,
timestamp: '2026-09-01'
},
{
id: '2',
counterparty: 'Liquidity Partner',
category: 'Liquidity',
amountUsd: 85000,
timestamp: '2026-09-02'
},
{
id: '3',
counterparty: 'Marketing Vendor',
category: 'Growth',
amountUsd: 26000,
timestamp: '2026-09-03'
}
];

const proposals: Proposal[] = [
{
id: 'MIP-12',
title: 'Expand ecosystem grants budget',
status: 'active',
impact: 'high',
summary:
'Proposes a larger grants allocation to accelerate Mantle-native application growth.'
},
{
id: 'MIP-11',
title: 'Treasury rebalancing policy',
status: 'active',
impact: 'medium',
summary:
'Introduces a structured treasury rebalancing process to manage token concentration.'
}
];

export default function DashboardPage() {
const treasury = summarizeTreasury(txs);
const governance = summarizeGovernance(proposals);
const digest = generateWeeklyDigest(txs, proposals);
return (
<>
<Navbar />
<main className="container" style={{ paddingTop: 32 }}>
<h1>Copilot Dashboard</h1>
<p className="muted">
Mocked Mantle organization insights generated from treasury and governance data.
</p>

<div className="grid grid-3" style={{ marginTop: 20 }}>
<div className="card">
<h3>Total Treasury Outflow</h3>
<p>${treasury.totalOutflow.toLocaleString()}</p>
</div>
<div className="card">
<h3>Active Proposals</h3>
<p>{governance.active}</p>
</div>
<div className="card">
<h3>High-impact Proposals</h3>
<p>{governance.highImpact}</p>
</div>
</div>

<div className="card" style={{ marginTop: 24 }}>
<h3>AI Treasury Observation</h3>
<p>{treasury.observation}</p>
</div>

<div className="card" style={{ marginTop: 24 }}>
<h3>AI Governance Observation</h3>
<p>{governance.observation}</p>
</div>

<div style={{ marginTop: 24 }}>
<AskCopilot />
</div>

<div className="card" style={{ marginTop: 24 }}>
<h3>Weekly Digest</h3>
<p><strong>{digest.headline}</strong></p>
<p>{digest.treasury}</p>
<p>{digest.governance}</p>
<p><strong>Recommendation:</strong> {digest.recommendation}</p>
</div>

<div className="card" style={{ marginTop: 24 }}>
<h3>Recent Treasury Activity</h3>
<table className="table">
<thead>
<tr>
<th>Counterparty</th>
<th>Category</th>
<th>Amount</th>
<th>Date</th>
</tr>
</thead>
<tbody>
{txs.map((tx) => (
<tr key={tx.id}>
<td>{tx.counterparty}</td>
<td>{tx.category}</td>
<td>${tx.amountUsd.toLocaleString()}</td>
<td>{tx.timestamp}</td>
</tr>
))}
</tbody>
</table>
</div>

<div className="card" style={{ marginTop: 24 }}>
<h3>Governance Proposals</h3>
<table className="table">
<thead>
<tr>
<th>ID</th>
<th>Title</th>
<th>Status</th>
<th>Impact</th>
</tr>
</thead>
<tbody>
{proposals.map((proposal) => (
<tr key={proposal.id}>
<td>{proposal.id}</td>
<td><a href={`/proposals/${proposal.id}`}>{proposal.title}</a></td>
<td>{proposal.status}</td>
<td>{proposal.impact}</td>
</tr>
))}
</tbody>
</table>
</div>
</main>
</>
);
}
