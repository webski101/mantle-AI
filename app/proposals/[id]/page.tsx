import { Navbar } from '../../../components/Navbar';

type Props = {
params: { id: string };
};

const proposalMap: Record<
string,
{ title: string; impact: string; summary: string; risks: string[]; questions: string[] }
> = {
'MIP-12': {
title: 'Expand ecosystem grants budget',
impact: 'High',
summary:
'This proposal expands the Mantle ecosystem grants budget to accelerate application growth and increase ecosystem participation.',
risks: [
'Higher treasury outflows over the next budgeting cycle',
'Need for clear grant accountability and reporting',
'Potential capital concentration without milestone-based controls'
],
questions: [
'How will grants be measured for ROI?',
'What controls prevent inefficient capital allocation?',
'What reporting cadence will contributors and the community receive?'
]
},
'MIP-11': {
title: 'Treasury rebalancing policy',
impact: 'Medium',
summary:
'This proposal introduces a structured treasury rebalancing policy to reduce token concentration and improve capital resilience.',
risks: [
'Possible execution timing risk during volatile market periods',
'Need for transparent treasury reporting after rebalancing'
],
questions: [
'What triggers a rebalancence?',
'Who authorizes execution windows?',
'How will the team communicate post-rebalance treasury composition?'
]
}
};

export default function ProposalDetailPage({ params }: Props) {
const proposal = proposalMap[params.id] || {
title: 'Unknown proposal',
impact: 'Unknown',
summary: 'No proposal data available for this id in the current prototype.',
risks: ['No data available'],
questions: ['What additional information is needed to review this proposal?']
};
return (
<>
<Navbar />
<main className="container" style={{ paddingTop: 32 }}>
<div className="badge">AI proposal brief</div>
<h1>{params.id}: {proposal.title}</h1>
<p className="muted">Impact level: {proposal.impact}</p>

<div className="card" style={{ marginTop: 20 }}>
<h3>AI Summary</h3>
<p>{proposal.summary}</p>
</div>

<div className="card" style={{ marginTop: 20 }}>
<h3>Key Risks</h3>
<ul>
{proposal.risks.map((risk) => (
<li key={risk}>{risk}</li>
))}
</ul>
</div>

<div className="card" style={{ marginTop: 20 }}>
<h3>Questions Delegates Should Ask</h3>
<ul>
{proposal.questions.map((question) => (
<li key={question}>{question}</li>
))}
</ul>
</div>
</main>
</>
);
}
