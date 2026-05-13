import { useState } from 'react';
import { motion } from 'framer-motion';
import { analyzeEmail } from '../api';
import PredictionBadge from '../components/PredictionBadge';
import RiskMeter from '../components/RiskMeter';
import LoadingSpinner from '../components/LoadingSpinner';

const suspiciousStyles = 'rounded-full bg-red-500/10 px-2 py-0.5 text-red-100';

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function highlightPhrase(text, highlights) {
  const safeText = escapeHTML(text);
  if (!highlights.length) return safeText;
  let replaced = safeText;
  highlights.forEach((phrase) => {
    const safePhrase = escapeHTML(phrase).replace(/[.*+?^${}()|[\\]\\]/g, '\\$&');
    const regex = new RegExp(`(${safePhrase})`, 'gi');
    replaced = replaced.replace(regex, '<mark>$1</mark>');
  });
  return replaced;
}

function EmailAnalyzer() {
  const [emailText, setEmailText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setResult(null);

    if (!emailText.trim()) {
      setError('Please enter the email content to analyze.');
      return;
    }

    try {
      setLoading(true);
      const analysis = await analyzeEmail(emailText);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError('Unable to analyze email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Email analyzer</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Detect phishing instantly</h2>
        </div>

        <form className="space-y-6" onSubmit={onSubmit}>
          <div>
            <label htmlFor="emailText" className="text-sm font-medium text-slate-200">
              Paste email content below
            </label>
            <textarea
              id="emailText"
              rows={12}
              value={emailText}
              onChange={(event) => setEmailText(event.target.value)}
              className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900/90 p-5 text-slate-100 shadow-inner shadow-black/20 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              placeholder="Example: Dear user, your account will be locked unless you verify your password immediately..."
            />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">
              The AI engine flags phishing patterns and stores every scan in MongoDB for history tracking.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
            >
              Analyze Email
            </button>
          </div>

          {error && <p className="rounded-3xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100">{error}</p>}
        </form>

        {loading && <LoadingSpinner />}

        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 space-y-6">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/20">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold text-white">Prediction</h3>
                  <PredictionBadge prediction={result.prediction} />
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300">{result.explanation}</p>
              </div>
              <RiskMeter value={result.riskScore} />
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/20">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Suspicious phrases</p>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                  {result.highlights.length} matched
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {result.highlights.length ? (
                  result.highlights.map((phrase) => (
                    <span key={phrase} className={suspiciousStyles}>
                      {phrase}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No suspicious tokens were highlighted.</p>
                )}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/20">
              <h3 className="text-xl font-semibold text-white">Email preview</h3>
              <div
                className="mt-4 whitespace-pre-wrap rounded-3xl border border-slate-800 bg-slate-950/80 p-5 text-sm leading-7 text-slate-200"
                dangerouslySetInnerHTML={{ __html: highlightPhrase(emailText, result.highlights) }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default EmailAnalyzer;
