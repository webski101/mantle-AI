export type TreasuryTx = {
id: string;
counterparty: string;
category: string;
amountUsd: number;
timestamp: string;
};

export type Proposal = {
id: string;
title: string;
status: 'active' | 'passed' | 'failed';
impact: 'low' | 'medium' | 'high';
summary: string;
};

export function summarizeTreasury(txs: TreasuryTx[]) {
const totalOutflow = txs.reduce((sum, tx) => sum + tx.amountUsd, 0);

const byCategory = txs.reduce<Record<string, number>>((acc, tx) => {
acc[tx.category] = (acc[tx.category] || 0) + tx.amountUsd;
return acc;
}, {});

const topCounterparty =
[...txs].sort((a, b) => b.amountUsd - a.amountUsd)[0]?.counterparty || 'N/A';

return {
totalOutflow,
byCategory,
topCounterparty,
observation:
txs.length > 0
? `Treasury activity is concentrated around ${topCounterparty}, with the highest spend category visible in recent outflows.`
: 'No treasury activity available.'
};
}

export function summarizeGovernance(proposals: Proposal[]) {
const active = proposals.filter((p) => p.status === 'active').length;
const highImpact = proposals.filter((p) => p.impact === 'high').length;

return {
active,
highImpact,
observation:
proposals.length > 0
? `${active} active proposals and ${highImpact} high-impact governance items need attention.`
: 'No governance activity available.'
};
}

export function generateWeeklyDigest(txs: TreasuryTx[], proposals: Proposal[]) {
const treasury = summarizeTreasury(txs);
const governance = summarizeGovernance(proposals);

return {
headline: 'Weekly Mantle operations digest',
treasury: treasury.observation,
governance: governance.observation,
recommendation:
'Review high-impact proposals alongside treasury outflows before the next execution cycle.'
};
}
