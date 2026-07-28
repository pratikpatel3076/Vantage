import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SubmissionPage from './pages/SubmissionPage';
import ResultsPage from './pages/ResultsPage';
import InvestorDashboard from './pages/InvestorDashboard';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-page text-ink flex flex-col selection:bg-accent selection:text-white font-sans">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<SubmissionPage />} />
            <Route path="/results/:id" element={<ResultsPage />} />
            <Route path="/investor" element={<InvestorDashboard />} />
          </Routes>
        </main>

        <footer className="border-t border-border bg-surface py-6 px-6 sm:px-10 mt-16">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <span className="font-serif font-semibold text-ink text-sm">Vantage</span>
              <span>·</span>
              <span>Institutional Funding Intelligence & Data-Room Platform</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[11px] text-ink-muted">Groq Llama-3.3 Engine</span>
              <span className="text-positive font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-positive inline-block"></span>
                System Operational
              </span>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

