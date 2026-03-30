import { NextResponse } from 'next/server';
import { summarizeGovernance, summarizeTreasury } from '../../../lib/analysis';

export async function GET() {
const txs = [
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
}
];

const proposals = [
{
id: 'MIP-12',
title: 'Expand ecosystem grants budget',
status: 'active' as const,
impact: 'high' as const,
summary: 'Proposes a larger grants allocation to accelerate application growth.'
}
];

return NextResponse.json({
treasury: summarizeTreasury(txs),
governance: summarizeGovernance(proposals)
});
}
