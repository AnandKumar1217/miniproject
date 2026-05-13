import { useEffect, useMemo, useState } from 'react';
import { fetchHistory } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Phishing', value: 'phishing' },
  { label: 'Safe', value: 'safe' },
];

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    fetchHistory()
      .then((data) => setHistory(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return history
      .filter((item) => (typeFilter === 'all' ? true : item.prediction === typeFilter))
      .filter((item) => item.emailText.toLowerCase().includes(query.toLowerCase()) || item.explanation.toLowerCase().includes(query.toLowerCase()));
  }, [history, query, typeFilter]);

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Scan history</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Email analysis records</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-400">
            Review every scan, apply filters by status, and search for suspicious phrases or email content.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
          <label className="block">
            <span className="text-sm text-slate-300">Search</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search email body or explanation"
              className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Filter</span>
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
            >
              {filters.map((item) => (
                <option key={item.value} value={item.value}>{item.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-2xl shadow-slate-950/40">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-slate-900/80 text-slate-400">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Prediction</th>
                <th className="px-6 py-4">Risk</th>
                <th className="px-6 py-4">Excerpt</th>
                <th className="px-6 py-4">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center text-slate-400">
                    No matching scan records found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item._id} className="border-t border-slate-800/80 hover:bg-slate-900/70">
                    <td className="px-6 py-4 text-slate-300">{new Date(item.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.prediction === 'phishing' ? 'bg-red-500/15 text-red-200' : 'bg-emerald-500/15 text-emerald-200'}`}>
                        {item.prediction}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-200">{item.riskScore}%</td>
                    <td className="px-6 py-4 text-slate-400">{item.emailText.slice(0, 80)}{item.emailText.length > 80 ? '…' : ''}</td>
                    <td className="px-6 py-4 text-slate-200">{item.confidence}%</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default History;
