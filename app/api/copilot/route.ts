import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import {
generateWeeklyDigest,
summarizeGovernance,
summarizeTreasury
} from '../../../lib/analysis';

const client = process.env.OPENAI_API_KEY
? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
: null;

export async function POST(request: Request) {
const body = await request.json();
const question =
typeof body?.question === 'string'
? body.question
: 'Summarize current Mantle activity';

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
},
{
id: '3',
counterparty: 'Marketing Vendor',
category: 'Growth',
amountUsd: 26000,
timestamp: '2026-09-03'
}
];

const proposals = [
{
id: 'MIP-12',
title: 'Expand ecosystem grants budget',
status: 'active' as const,
impact: 'high' as const,
summary:
'Proposes a larger grants allocation to accelerate Mantle-native application growth.'
},
{
id: 'MIP-11',
title: 'Treasury rebalancing policy',
status: 'active' as const,
impact: 'medium' as const,
summary:
'Introduces a structured treasury rebalancing process to manage token concentration.'
}
];

const treasury = summarizeTreasury(txs);
const governance = summarizeGovernance(proposals);
const digest = generateWeeklyDigest(txs, proposals);

if (!client) {
const answer = [
  `Question: ${question}`,
  treasury.observation,
  governance.observation,
  `Weekly recommendation: ${digest.recommendation}`
  ].join(' ');

  return NextResponse.json({
  mode: 'mock-fallback',
  answer,
  notes:
  'Set OPENAI_API_KEY in .env.local to use real LLM responses.'
  });
  }

  const prompt = `You are Mantle Copilot, an AI treasury and governance intelligence assistant for Mantle ecosystem organizations.

  User question:
  ${question}

  Treasury summary:
  ${JSON.stringify(treasury, null, 2)}

  Governance summary:
  ${JSON.stringify(governance, null, 2)}

  Weekly digest:
  ${JSON.stringify(digest, null, 2)}

  Answer as a concise but useful operational copilot. Be specific, practical, and easy for a DAO/operator to understand.
  `;

  try {
  const completion = await client.chat.completions.create({
  model: 'gpt-4o-mini',
  messages: [
  {
  role: 'system',
  content:
  'You are an AI operations copilot for Mantle treasury and governance intelligence.'
  },
  {
  role: 'user',
  content: prompt
  }
  ],
  temperature: 0.4
  });

  const answer =
  completion.choices[0]?.message?.content ||
  'No answer returned from model.';

  return NextResponse.json({
  mode: 'openai-live',
  answer
  });
  } catch (error) {
  const fallback = [
  `Question: ${question}`,
  treasury.observation,
  governance.observation,
  `Weekly recommendation: ${digest.recommendation}`
  ].join(' ');

  return NextResponse.json({
  mode: 'openai-error-fallback',
  answer: fallback,
  error: error instanceof Error ? error.message : 'Unknown error'
  });
  }
  }
