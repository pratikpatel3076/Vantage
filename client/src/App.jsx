import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SubmissionPage from './pages/SubmissionPage';
import ResultsPage from './pages/ResultsPage';
import InvestorDashboard from './pages/InvestorDashboard';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white font-sans">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<SubmissionPage />} />
            <Route path="/results/:id" element={<ResultsPage />} />
            <Route path="/investor" element={<InvestorDashboard />} />
          </Routes>
        </main>

        <footer className="border-t border-slate-200 bg-white py-5 px-4 mt-12">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-900">Vantage</span>
              <span>•</span>
              <span>Institutional Funding Intelligence & Data-Room Platform</span>
            </div>
            <div className="flex items-center gap-4 text-slate-500">
              <span className="font-mono text-[11px] text-slate-400">Groq Llama-3.3 Engine</span>
              <span className="text-emerald-700 font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block"></span>
                System Operational
              </span>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

