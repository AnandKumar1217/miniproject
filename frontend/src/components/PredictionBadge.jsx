function PredictionBadge({ prediction }) {
  const isPhishing = prediction === 'phishing';
  return (
    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${isPhishing ? 'bg-red-500/15 text-red-300' : 'bg-emerald-500/15 text-emerald-300'}`}>
      {prediction === 'phishing' ? 'Phishing Alert' : 'Safe' }
    </span>
  );
}

export default PredictionBadge;
