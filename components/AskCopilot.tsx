'use client';

import { useState } from 'react';

export function AskCopilot() {
const [question, setQuestion] = useState(
'What changed this week that the team should care about?'
);
const [answer, setAnswer] = useState('');
const [loading, setLoading] = useState(false);

async function ask() {
setLoading(true);
setAnswer('');

try {
const res = await fetch('/api/copilot', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ question })
});

const data = await res.json();
setAnswer(data.answer || 'No answer returned.');
} catch {
setAnswer('Something went wrong while querying the copilot.');
} finally {
setLoading(false);
}
}

return (
<div className="card">
<h3>Ask Copilot</h3>
<p className="muted">
Ask a natural-language question about Mantle treasury or governance activity.
</p>
<textarea
value={question}
onChange={(e) => setQuestion(e.target.value)}
style={{
width: '100%',
minHeight: 110,
padding: 12,
borderRadius: 12,
border: '1px solid rgba(255,255,255,0.12)',
background: 'rgba(255,255,255,0.03)',
color: 'white'
}}
/>
<button className="button" style={{ marginTop: 12 }} onClick={ask} disabled={loading}>
{loading ? 'Thinking...' : 'Ask Copilot'}
</button>
{answer && (
<div
style={{
marginTop: 16,
padding: 14,
borderRadius: 12,
background: 'rgba(255,255,255,0.04)'
}}
>
<strong>Answer</strong>
<p style={{ marginBottom: 0 }}>{answer}</p>
</div>
)}
</div>
);
}
