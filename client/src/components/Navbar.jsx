import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, FileText, BarChart3 } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="border-b border-slate-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group no-underline">
          <div className="w-9 h-9 bg-blue-700 rounded-md flex items-center justify-center shadow-sm group-hover:bg-blue-800 transition-colors">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-heading font-bold text-base text-slate-900 leading-tight flex items-center gap-2">
              Vantage <span className="text-[10px] font-mono bg-slate-100 text-slate-700 border border-slate-200 font-semibold px-2 py-0.5 rounded">v1.0</span>
            </div>
            <div className="text-[10px] font-sans font-semibold text-slate-500 tracking-wider uppercase">
              Institutional Funding Intelligence
            </div>
          </div>
        </Link>

        {/* Navigation links */}
        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className={`font-sans text-xs font-semibold px-3.5 py-2 rounded-md transition-all flex items-center gap-2 ${
              location.pathname === '/'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <FileText className={`w-4 h-4 ${location.pathname === '/' ? 'text-white' : 'text-slate-500'}`} />
            <span>Submit Proposal</span>
          </Link>

          <Link
            to="/investor"
            className={`font-sans text-xs font-semibold px-3.5 py-2 rounded-md transition-all flex items-center gap-2 ${
              location.pathname === '/investor'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <BarChart3 className={`w-4 h-4 ${location.pathname === '/investor' ? 'text-white' : 'text-slate-500'}`} />
            <span>Investor Analytics</span>
          </Link>
        </nav>

      </div>
    </header>
  );
}

