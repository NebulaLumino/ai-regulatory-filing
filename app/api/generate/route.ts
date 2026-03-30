import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { filingType, entityName, industry, revenue, employees, jurisdiction, complianceStatus, description } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'OPENAI_API_KEY is not configured' }, { status: 500 });

    const prompt = `You are an expert regulatory compliance officer. Generate a comprehensive regulatory filing document and compliance report for:

**Filing Details**
- Filing Type: ${filingType}
- Entity: ${entityName}
- Industry: ${industry || 'General'}
- Annual Revenue: $${revenue || 0}
- Employees: ${employees || 'N/A'}
- Jurisdiction: ${jurisdiction || 'Federal'}
- Compliance Status: ${complianceStatus}
- Description: ${description || 'Standard regulatory filing'}

Generate a comprehensive regulatory filing document in markdown format:

1. **Filing Cover Page** — Form designation, entity name, filing date, period covered, preparer information
2. **Executive Compliance Summary** — Overall compliance posture, key metrics, material changes from prior period
3. **Regulatory Authority Reference** — Governing statutes, rules, and regulations (${jurisdiction || 'applicable jurisdiction'})
4. **Required Disclosures Checklist** — All items required for a ${filingType} filing:
   - Financial statements and notes
   - Legal proceedings
   - Material contracts
   - Risk factors
   - Management discussion and analysis (MD&A)
   - Changes in accounting policies
   - Subsequent events
5. **Compliance Assessment** — Current state of compliance by regulatory area:
   - ${filingType.includes('sec') ? 'SEC disclosure requirements and XBRL tagging' : 'Regulatory requirements applicable'}
   - Financial reporting accuracy
   - Internal controls (SOX if applicable)
   - Related party transactions
   - Off-balance sheet arrangements
6. **Material Events Disclosure** — Events requiring disclosure in the filing period:
   - ${complianceStatus === 'recent_violation' ? 'Material violations and remediation actions' : 'Legal proceedings and contingencies'}
   - ${complianceStatus === 'under_investigation' ? 'Government investigations and their status' : 'Regulatory inquiries (if any)'}
   - Material acquisitions or divestitures
   - Changes in leadership or board
7. **Risk Factor Analysis** — Industry-specific and entity-specific risk factors
8. **Forward-Looking Statements** — MD&A with forward-looking commentary
9. **Exhibit Checklist** — Required exhibits and attachments
10. **Certifications & Signatures** — Required certifications (CEO/CFO for SEC filings)
11. **Compliance Calendar** — Key upcoming filing deadlines and regulatory dates

Format professionally. Include placeholders for entity-specific data that must be inserted. Be thorough and reference specific regulatory frameworks.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        max_tokens: 2500,
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'API request failed');
    return NextResponse.json({ result: data.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
