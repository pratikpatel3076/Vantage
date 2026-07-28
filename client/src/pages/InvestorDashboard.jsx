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
      <div className="max-w-4xl mx-auto px-6 py-24 text-center space-y-6 animate-page-entrance">
        <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full mx-auto animate-spin"></div>
        <div className="font-serif font-semibold text-lg text-ink">
          Loading Ecosystem Intelligence & Funding Directory...
        </div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center space-y-6 animate-page-entrance">
        <div className="p-8 bg-surface border border-border rounded-card max-w-md mx-auto space-y-4 shadow-card">
          <AlertCircle className="w-8 h-8 text-risk mx-auto stroke-[1.5]" />
          <h3 className="font-serif font-semibold text-lg text-ink">Analytics Error</h3>
          <p className="font-sans text-xs text-ink-muted">{error || "Failed to fetch analytics"}</p>
          <button onClick={fetchDashboardData} className="bg-accent text-white text-xs font-semibold px-4 py-2 rounded-btn hover:bg-accent-hover transition-colors">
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
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10 space-y-12 animate-page-entrance">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-border pb-6">
        <div className="space-y-2">
          <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-accent stroke-[1.5]" /> Aggregate Ecosystem Intelligence
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
            Investor & Institutional Analytics
          </h1>
          <p className="font-sans text-sm text-ink-muted max-w-3xl">
            Macro overview of startup readiness scores, sector distribution, capital requests, and active Indian funding opportunities.
          </p>
        </div>

        <Link to="/" className="border border-border bg-surface hover:bg-page text-ink font-sans text-xs font-semibold px-4 py-2.5 rounded-btn transition-colors shrink-0">
          + Evaluate New Proposal
        </Link>
      </div>

      {/* Top Metric Cards (Design System Stat Blocks) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-surface border border-border rounded-card p-6 space-y-2 shadow-card">
          <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center justify-between">
            <span>Total Proposals</span>
            <Users className="w-4 h-4 text-ink-muted stroke-[1.5]" />
          </div>
          <div className="font-mono text-3xl font-bold text-ink">
            {analytics.totalStartups}
          </div>
          <div className="text-xs font-sans text-ink-muted">Evaluated in platform</div>
        </div>

        <div className="bg-surface border border-border rounded-card p-6 space-y-2 shadow-card">
          <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center justify-between">
            <span>Avg Readiness Score</span>
            <Award className="w-4 h-4 text-positive stroke-[1.5]" />
          </div>
          <div className="font-mono text-3xl font-bold text-ink">
            {analytics.avgReadinessScore} <span className="text-xs font-sans text-ink-muted font-normal">/ 100</span>
          </div>
          <div className="text-xs font-sans text-ink-muted">Aggregate venture quality</div>
        </div>

        <div className="bg-surface border border-border rounded-card p-6 space-y-2 shadow-card">
          <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center justify-between">
            <span>Avg Funding Ask</span>
            <DollarSign className="w-4 h-4 text-accent stroke-[1.5]" />
          </div>
          <div className="font-mono text-3xl font-bold text-ink">
            ₹{analytics.avgFundingAskLakhs}L
          </div>
          <div className="text-xs font-sans text-ink-muted">Average request in Lakhs</div>
        </div>

        <div className="bg-surface border border-border rounded-card p-6 space-y-2 shadow-card">
          <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center justify-between">
            <span>Active Schemes</span>
            <Layers className="w-4 h-4 text-ink-muted stroke-[1.5]" />
          </div>
          <div className="font-mono text-3xl font-bold text-ink">
            {opportunities.length}
          </div>
          <div className="text-xs font-sans text-ink-muted">Seeded Indian schemes & funds</div>
        </div>

      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 1. Sector Breakdown Chart */}
        <div className="bg-surface border border-border rounded-card p-6 sm:p-8 space-y-6 shadow-card">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="font-serif font-semibold text-lg text-ink flex items-center gap-2">
              <PieChart className="w-4 h-4 text-accent stroke-[1.5]" /> Sector Distribution & Avg Ask
            </h2>
            <span className="font-sans text-xs text-ink-muted">Count / Avg Ask</span>
          </div>

          <div className="space-y-4 font-sans text-xs">
            {analytics.sectorStats && analytics.sectorStats.length > 0 ? (
              analytics.sectorStats.map((sec, idx) => {
                const maxCount = Math.max(...analytics.sectorStats.map(s => s.count), 1);
                const percent = Math.round((sec.count / maxCount) * 100);
                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-ink font-medium">
                      <span className="font-semibold">{sec.sector}</span>
                      <span className="font-mono text-ink-muted">{sec.count} startups · Avg ₹{sec.avgAsk}L</span>
                    </div>
                    <div className="h-2 bg-page rounded-full overflow-hidden border border-border">
                      <div 
                        className="h-full bg-accent rounded-full" 
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-ink-muted text-center py-6">No sector data available yet.</div>
            )}
          </div>
        </div>

        {/* 2. Score Distribution Histogram */}
        <div className="bg-surface border border-border rounded-card p-6 sm:p-8 space-y-6 shadow-card">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="font-serif font-semibold text-lg text-ink flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-accent stroke-[1.5]" /> Readiness Score Distribution
            </h2>
            <span className="font-sans text-xs text-ink-muted">Bucket Histogram</span>
          </div>

          <div className="grid grid-cols-4 gap-4 text-center font-sans">
            {Object.entries(analytics.scoreDistribution || {}).map(([bucket, count]) => {
              const total = analytics.totalStartups || 1;
              const heightPct = Math.round((count / total) * 100);
              const isHigh = bucket.includes('76') || bucket.includes('90');
              const isLow = bucket.includes('0-49');

              let barColor = 'bg-accent';
              if (isHigh) barColor = 'bg-positive';
              if (isLow) barColor = 'bg-risk';

              return (
                <div key={bucket} className="flex flex-col items-center justify-end h-52 bg-page p-3 rounded-btn border border-border">
                  <span className="font-mono text-xs font-bold text-ink mb-2">{count}</span>
                  <div 
                    className={`w-full ${barColor} rounded-t-chip transition-all duration-300`}
                    style={{ height: `${Math.max(12, heightPct)}%` }}
                  ></div>
                  <span className="text-[11px] text-ink-muted mt-3 font-mono font-semibold">{bucket}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* FUNDING OPPORTUNITIES DIRECTORY */}
      <div className="space-y-6 pt-4 border-t border-border">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif font-semibold text-xl text-ink flex items-center gap-2">
              <Layers className="w-5 h-5 text-accent stroke-[1.5]" />
              Indian Funding Schemes Directory ({filteredOpportunities.length})
            </h2>
            <p className="font-sans text-xs text-ink-muted mt-1">
              Explore seeded government schemes, grants, incubators, accelerators, angel networks & VCs.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-60">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-ink-muted stroke-[1.5]" />
              <input
                type="text"
                placeholder="Search scheme..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-surface border border-border rounded-btn pl-9 pr-3 py-2 text-xs text-ink font-sans focus:outline-none focus:border-accent w-full"
              />
            </div>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-surface border border-border rounded-btn px-3 py-2 text-xs text-ink font-sans focus:outline-none focus:border-accent cursor-pointer w-full sm:w-auto"
            >
              {typesList.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Directory Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOpportunities.map((opp) => (
            <div key={opp._id} className="bg-surface border border-border rounded-card p-6 space-y-4 flex flex-col justify-between shadow-card hover:border-accent transition-colors duration-150">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-accent bg-page px-2 py-0.5 rounded-chip border border-border">
                    {opp.type}
                  </span>
                  <span className="text-xs font-sans text-ink-muted flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 stroke-[1.5]" /> {opp.region}
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-base text-ink leading-snug">{opp.name}</h3>
                <p className="font-sans text-xs text-ink-muted line-clamp-3 leading-relaxed">
                  {opp.description}
                </p>
              </div>

              <div className="pt-3 border-t border-border space-y-2 font-sans text-xs">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Ticket Range:</span>
                  <span className="text-ink font-mono font-bold">₹{opp.ticketSizeMinLakhs}L – ₹{opp.ticketSizeMaxLakhs}L</span>
                </div>
                <div className="text-ink-muted">
                  Sectors: <span className="text-ink font-medium">{opp.sectorFocus.join(', ')}</span>
                </div>
                <div className="text-ink-muted">
                  Stages: <span className="text-ink font-medium">{opp.stageFocus.join(', ')}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

