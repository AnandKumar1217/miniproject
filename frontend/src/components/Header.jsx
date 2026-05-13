import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', to: '/' },
  { label: 'Analyzer', to: '/analyzer' },
  { label: 'History', to: '/history' },
];

function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-sky-400">CyberGuard AI</p>
          <h1 className="text-xl font-semibold text-slate-100 sm:text-2xl">Phishing Email Detector</h1>
        </div>
        <nav className="flex items-center gap-4 text-sm text-slate-300">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 transition ${
                  isActive ? 'bg-slate-700 text-white shadow-lg shadow-slate-900/30' : 'hover:bg-slate-800/80'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
