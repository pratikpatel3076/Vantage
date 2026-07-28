import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, FileText, BarChart3 } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="border-b border-border bg-surface sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group no-underline">
          <Building2 className="w-5 h-5 text-accent stroke-[1.5]" />
          <div>
            <div className="font-serif font-semibold text-lg text-ink leading-tight flex items-center gap-2">
              Vantage <span className="text-[10px] font-mono bg-page text-ink-muted border border-border font-medium px-1.5 py-0.5 rounded-chip">v1.0</span>
            </div>
            <div className="text-[10px] font-sans font-semibold text-ink-muted tracking-[0.08em] uppercase">
              Institutional Funding Intelligence
            </div>
          </div>
        </Link>

        {/* Navigation links */}
        <nav className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/"
            className={`font-sans text-xs font-medium px-3.5 py-2 rounded-btn transition-colors duration-150 flex items-center gap-2 ${
              location.pathname === '/'
                ? 'bg-accent text-white shadow-xs'
                : 'text-ink-muted hover:text-ink hover:bg-page'
            }`}
          >
            <FileText className={`w-4 h-4 stroke-[1.5] ${location.pathname === '/' ? 'text-white' : 'text-ink-muted'}`} />
            <span>Submit Proposal</span>
          </Link>

          <Link
            to="/investor"
            className={`font-sans text-xs font-medium px-3.5 py-2 rounded-btn transition-colors duration-150 flex items-center gap-2 ${
              location.pathname === '/investor'
                ? 'bg-accent text-white shadow-xs'
                : 'text-ink-muted hover:text-ink hover:bg-page'
            }`}
          >
            <BarChart3 className={`w-4 h-4 stroke-[1.5] ${location.pathname === '/investor' ? 'text-white' : 'text-ink-muted'}`} />
            <span>Investor Analytics</span>
          </Link>
        </nav>

      </div>
    </header>
  );
}

