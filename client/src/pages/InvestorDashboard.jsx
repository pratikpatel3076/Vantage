import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, PieChart, Users, DollarSign, Award, 
  Layers, MapPin, Search, RefreshCw, AlertCircle 
} from 'lucide-react';

export default function InvestorDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Directory Filter
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch overview analytics
      const res = await fetch('/api/analytics/overview');
      if (!res.ok) throw new Error("Failed to load investor analytics overview");
      const overviewData = await res.json();
      setAnalytics(overviewData);

      // 2. Fetch seeded funding opportunities directory
      const oppRes = await fetch('/api/opportunities');
      if (oppRes.ok) {
        const oppData = await oppRes.json();
        setOpportunities(oppData);
      }
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-12 h-12 bg-blue-700 rounded-md mx-auto flex items-center justify-center animate-spin shadow-sm">
          <RefreshCw className="w-6 h-6 text-white" />
        </div>
        <div className="font-heading font-bold text-sm text-slate-900">
          Loading Ecosystem Intelligence & Funding Directory...
        </div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="p-6 bg-red-50 border border-red-200 rounded-md max-w-md mx-auto space-y-3">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
          <h3 className="font-heading font-bold text-sm text-red-900">Analytics Error</h3>
          <p className="font-sans text-xs text-red-700">{error || "Failed to fetch analytics"}</p>
          <button onClick={fetchDashboardData} className="vantage-btn-primary text-xs">
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  // Filter funding opportunities directory
  const filteredOpportunities = opportunities.filter(opp => {
    const matchesType = selectedType === 'All' || opp.type === selectedType;
    const matchesQuery = opp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         opp.sectorFocus.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesQuery;
  });

  const typesList = ['All', 'Government Scheme', 'Grant', 'Incubator', 'Accelerator', 'VC', 'Angel Network'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="vantage-card p-6 sm:p-8 space-y-3 bg-white border-l-4 border-l-blue-700">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 font-sans font-semibold text-xs rounded">
              <BarChart3 className="w-3.5 h-3.5 text-blue-700" /> Aggregate Ecosystem Intelligence
            </div>
            <h1 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 mt-2">
              Investor & Ecosystem Analytics
            </h1>
            <p className="font-sans text-xs text-slate-600 max-w-3xl">
              Macro overview of startup readiness scores, sector distribution, capital requests, and active Indian funding schemes.
            </p>
          </div>

          <Link to="/" className="vantage-btn-secondary text-xs shrink-0">
            + Evaluate New Proposal
          </Link>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="vantage-card p-5 space-y-2 bg-white">
          <div className="font-sans text-xs font-semibold text-slate-500 flex items-center justify-between uppercase tracking-wider">
            <span>Total Proposals</span>
            <Users className="w-4 h-4 text-blue-700" />
          </div>
          <div className="font-mono text-2xl font-bold text-slate-900">
            {analytics.totalStartups}
          </div>
          <div className="text-[11px] font-sans text-slate-500">Evaluated in platform</div>
        </div>

        <div className="vantage-card p-5 space-y-2 bg-white">
          <div className="font-sans text-xs font-semibold text-slate-500 flex items-center justify-between uppercase tracking-wider">
            <span>Avg Readiness Score</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-mono text-2xl font-bold text-slate-900">
            {analytics.avgReadinessScore} <span className="text-xs font-sans text-slate-400 font-normal">/ 100</span>
          </div>
          <div className="text-[11px] font-sans text-slate-500">Aggregate startup quality</div>
        </div>

        <div className="vantage-card p-5 space-y-2 bg-white">
          <div className="font-sans text-xs font-semibold text-slate-500 flex items-center justify-between uppercase tracking-wider">
            <span>Avg Funding Ask</span>
            <DollarSign className="w-4 h-4 text-blue-700" />
          </div>
          <div className="font-mono text-2xl font-bold text-slate-900">
            ₹{analytics.avgFundingAskLakhs}L
          </div>
          <div className="text-[11px] font-sans text-slate-500">Average request in Lakhs</div>
        </div>

        <div className="vantage-card p-5 space-y-2 bg-white">
          <div className="font-sans text-xs font-semibold text-slate-500 flex items-center justify-between uppercase tracking-wider">
            <span>Active Schemes</span>
            <Layers className="w-4 h-4 text-slate-700" />
          </div>
          <div className="font-mono text-2xl font-bold text-slate-900">
            {opportunities.length}
          </div>
          <div className="text-[11px] font-sans text-slate-500">Seeded Indian grants & funds</div>
        </div>

      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 1. Sector Breakdown Chart */}
        <div className="vantage-card p-6 space-y-4 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="font-heading font-bold text-sm text-slate-900 flex items-center gap-2">
              <PieChart className="w-4 h-4 text-blue-700" /> Sector Breakdown & Avg Ask
            </h2>
            <span className="font-sans text-xs text-slate-500">Count / Avg Ask</span>
          </div>

          <div className="space-y-3 font-sans text-xs">
            {analytics.sectorStats && analytics.sectorStats.length > 0 ? (
              analytics.sectorStats.map((sec, idx) => {
                const maxCount = Math.max(...analytics.sectorStats.map(s => s.count), 1);
                const percent = Math.round((sec.count / maxCount) * 100);
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-slate-700 font-medium">
                      <span className="font-bold text-slate-900">{sec.sector}</span>
                      <span className="font-mono text-slate-500">{sec.count} startups • Avg ₹{sec.avgAsk}L</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-xs overflow-hidden border border-slate-200">
                      <div 
                        className="h-full bg-blue-700 rounded-xs" 
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-slate-500 text-center py-4">No sector data available yet.</div>
            )}
          </div>
        </div>

        {/* 2. Score Distribution Histogram */}
        <div className="vantage-card p-6 space-y-4 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="font-heading font-bold text-sm text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-700" /> Readiness Score Distribution
            </h2>
            <span className="font-sans text-xs text-slate-500">Bucket Histogram</span>
          </div>

          <div className="grid grid-cols-4 gap-3 text-center font-sans">
            {Object.entries(analytics.scoreDistribution || {}).map(([bucket, count]) => {
              const total = analytics.totalStartups || 1;
              const heightPct = Math.round((count / total) * 100);
              return (
                <div key={bucket} className="flex flex-col items-center justify-end h-48 bg-slate-50 p-3 rounded-md border border-slate-200">
                  <span className="font-mono text-xs font-bold text-slate-900 mb-2">{count}</span>
                  <div 
                    className="w-full bg-blue-700 rounded-t-xs transition-all"
                    style={{ height: `${Math.max(10, heightPct)}%` }}
                  ></div>
                  <span className="text-[11px] text-slate-600 mt-2 font-mono font-semibold">{bucket}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* FUNDING SCHEMES DIRECTORY (SEEDED DATA INSPECTOR) */}
      <div className="space-y-6 pt-4">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-heading font-bold text-lg text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-700" />
              India Funding Opportunities Directory ({filteredOpportunities.length})
            </h2>
            <p className="font-sans text-xs text-slate-500 mt-1">
              Explore seeded government schemes, grants, incubators, accelerators, angel networks & VCs.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-56">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search scheme..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="vantage-input text-xs pl-9 py-2"
              />
            </div>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="vantage-input text-xs py-2 w-full sm:w-auto"
            >
              {typesList.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Directory Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOpportunities.map((opp) => (
            <div key={opp._id} className="vantage-card p-5 space-y-3 flex flex-col justify-between bg-white">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="vantage-badge vantage-badge-primary">
                    {opp.type}
                  </span>
                  <span className="text-xs font-sans text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {opp.region}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-sm text-slate-900 leading-snug">{opp.name}</h3>
                <p className="font-sans text-xs text-slate-600 line-clamp-3">
                  {opp.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-1.5 font-sans text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Target Range:</span>
                  <span className="text-slate-900 font-mono font-bold">₹{opp.ticketSizeMinLakhs}L – ₹{opp.ticketSizeMaxLakhs}L</span>
                </div>
                <div className="text-slate-500">
                  Sectors: <span className="text-slate-900 font-medium">{opp.sectorFocus.join(', ')}</span>
                </div>
                <div className="text-slate-500">
                  Stages: <span className="text-slate-900 font-medium">{opp.stageFocus.join(', ')}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

