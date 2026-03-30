'use client';

import { useState } from 'react';

const ACCENT = 'text-indigo-400';

export default function RegulatoryFilingPage() {
  const [filingType, setFilingType] = useState('sec_10k');
  const [entityName, setEntityName] = useState('');
  const [industry, setIndustry] = useState('');
  const [revenue, setRevenue] = useState('');
  const [employees, setEmployees] = useState('');
  const [jurisdiction, setJurisdiction] = useState('');
  const [complianceStatus, setComplianceStatus] = useState('current');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filingType, entityName, industry, revenue, employees, jurisdiction, complianceStatus, description }),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data.result);
    } catch {
      setError('Failed to generate regulatory filing. Please try again.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className={`text-4xl font-bold ${ACCENT} mb-2`}>AI Regulatory Filing</h1>
          <p className="text-gray-400">Regulatory filing & compliance report generator</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Filing / Report Type</label>
            <select value={filingType} onChange={e => setFilingType(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500">
              <option value="sec_10k">SEC 10-K (Annual Report)</option>
              <option value="sec_10q">SEC 10-Q (Quarterly Report)</option>
              <option value="sec_8k">SEC 8-K (Current Report)</option>
              <option value="sec_s1">SEC S-1 (IPO Registration)</option>
              <option value="annual_report">Annual Report to Shareholders</option>
              <option value="sox_302">SOX 302 Certification</option>
              <option value="doj_report">DOJ Compliance Report</option>
              <option value="finra_filing">FINRA Filing</option>
              <option value="state_regulatory">State Regulatory Filing</option>
              <option value="environmental">Environmental Compliance Report</option>
              <option value="custom">Custom Regulatory Filing</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Entity / Company Name</label>
              <input type="text" value={entityName} onChange={e => setEntityName(e.target.value)} placeholder="e.g. Acme Corp"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Industry</label>
              <input type="text" value={industry} onChange={e => setIndustry(e.target.value)} placeholder="e.g. Technology, Healthcare"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Annual Revenue ($)</label>
              <input type="number" value={revenue} onChange={e => setRevenue(e.target.value)} placeholder="e.g. 25000000"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Number of Employees</label>
              <input type="number" value={employees} onChange={e => setEmployees(e.target.value)} placeholder="e.g. 500"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Regulatory Jurisdiction</label>
            <input type="text" value={jurisdiction} onChange={e => setJurisdiction(e.target.value)}
              placeholder="e.g. Federal, SEC, FDA, CFTC, State of California"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Compliance Status</label>
            <select value={complianceStatus} onChange={e => setComplianceStatus(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500">
              <option value="current">Currently Compliant</option>
              <option value="recent_violation">Recent Violation — Remedying</option>
              <option value="under_investigation">Under Investigation</option>
              <option value="first_filing">First-Time Filer</option>
              <option value="delinquent">Delinquent / Past Due</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Filing Description / Context</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3}
              placeholder="Describe the filing context, notable events, or specific regulatory requirements..."
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-semibold py-3 rounded-xl transition-colors">
            {loading ? 'Generating Regulatory Filing...' : 'Generate Regulatory Filing'}
          </button>
        </form>

        {error && <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm mb-6">{error}</div>}

        {result && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <h2 className={`text-lg font-semibold ${ACCENT} mb-4`}>Regulatory Filing & Compliance Report</h2>
            <div className="prose prose-invert prose-indigo max-w-none text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
