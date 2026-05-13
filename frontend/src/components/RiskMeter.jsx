function RiskMeter({ value }) {
  const normalized = Math.min(100, Math.max(0, value));
  const colorClass = normalized >= 65 ? 'bg-red-500' : normalized >= 35 ? 'bg-amber-400' : 'bg-emerald-400';

  return (
    <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-slate-950/20">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>Risk Score</span>
        <span className="font-semibold text-slate-100">{normalized}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
        <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${normalized}%` }} />
      </div>
    </div>
  );
}

export default RiskMeter;
