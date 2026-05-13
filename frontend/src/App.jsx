import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import EmailAnalyzer from './pages/EmailAnalyzer';
import Dashboard from './pages/Dashboard';
import History from './pages/History';

const pageTransition = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <Routes>
            <Route
              path="/"
              element={
                <motion.div {...pageTransition} transition={{ duration: 0.35 }}>
                  <Dashboard />
                </motion.div>
              }
            />
            <Route
              path="/analyzer"
              element={
                <motion.div {...pageTransition} transition={{ duration: 0.35 }}>
                  <EmailAnalyzer />
                </motion.div>
              }
            />
            <Route
              path="/history"
              element={
                <motion.div {...pageTransition} transition={{ duration: 0.35 }}>
                  <History />
                </motion.div>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
