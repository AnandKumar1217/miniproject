import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchStats } from '../api';
import StatCard from '../components/StatCard';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats()
      .then((data) => {
        setStats(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Live threat analytics</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Security dashboard</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-400">
            Track your email scan performance, phishing detection trends, and explore risk analytics in one modern security control panel.
          </p>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center text-slate-400">Loading analytics…</div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <StatCard title="Total Scans" value={stats.total ?? 0} accent="text-sky-300" description="All scanned emails stored in MongoDB." />
            <StatCard title="Phishing Detected" value={stats.phishingCount ?? 0} accent="text-red-300" description="Flagged as phishing / suspicious." />
            <StatCard title="Safe Emails" value={stats.safeCount ?? 0} accent="text-emerald-300" description="Verified as safe by the AI engine." />
          </div>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/40">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Risk curve</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">Trend by day</h3>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats?.trend || []} margin={{ top: 10, right: 0, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.15)" vertical={false} />
                <XAxis dataKey="_id" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(148,163,184,0.16)', borderRadius: 16 }} />
                <Area type="monotone" dataKey="averageRisk" stroke="#38bdf8" fill="url(#riskGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/40">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Quick insights</p>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-slate-900/80 p-5 text-sm text-slate-300">
              <p className="font-semibold text-white">Security posture</p>
              <p className="mt-2 leading-6">The system evaluates email content on urgency, links, login requests, OTP demands, and account verification keywords.</p>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5 text-sm text-slate-300">
              <p className="font-semibold text-white">Why it matters</p>
              <p className="mt-2 leading-6">Connecting your scans to MongoDB gives you a searchable audit trail for rapid incident review and future risk analysis.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
