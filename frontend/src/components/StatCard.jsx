function StatCard({ title, value, accent, description }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{title}</p>
      <p className={`mt-4 text-4xl font-semibold ${accent}`}>{value}</p>
      {description && <p className="mt-2 text-sm text-slate-400">{description}</p>}
    </div>
  );
}

export default StatCard;
