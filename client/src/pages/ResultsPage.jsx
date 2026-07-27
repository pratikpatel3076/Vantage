import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, AlertTriangle, ShieldAlert, Lightbulb, 
  Target, ArrowLeft, RefreshCw, Sparkles, DollarSign, Users, MapPin, Edit3 
} from 'lucide-react';

export default function ResultsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Improvement loop interactive state
  const [isImproving, setIsImproving] = useState(false);
  const [improvedPitch, setImprovedPitch] = useState('');
  const [resubmitting, setResubmitting] = useState(false);

  useEffect(() => {
    fetchResults();
  }, [id]);

  const fetchResults = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch startup + evaluation
      const res = await fetch(`/api/startups/${id}`);
      if (!res.ok) throw new Error("Failed to fetch startup results");
      const resultData = await res.json();
      setData(resultData);
      setImprovedPitch(resultData.startup.description || '');

      // 2. Fetch matches
      const matchRes = await fetch(`/api/startups/${id}/matches`);
      if (matchRes.ok) {
        const matchData = await matchRes.json();
        setMatches(matchData);
      }
    } catch (err) {
      console.error("Error loading results:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResubmitImprovedPitch = async (e) => {
    e.preventDefault();
    if (!data || !data.startup) return;
    setResubmitting(true);

    try {
      const payload = {
        founderName: data.startup.founderName,
        email: data.startup.email,
        startupName: data.startup.startupName,
        sector: data.startup.sector,
        stage: data.startup.stage,
        fundingAskLakhs: data.startup.fundingAskLakhs,
        teamSize: data.startup.teamSize,
        description: improvedPitch
      };

      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const updated = await res.json();
      if (!res.ok) throw new Error(updated.error || "Failed to recalculate score");

      setIsImproving(false);
      navigate(`/results/${updated.startup._id}`);
    } catch (err) {
      alert("Error resubmitting pitch: " + err.message);
    } finally {
      setResubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-12 h-12 bg-blue-700 rounded-md mx-auto flex items-center justify-center animate-spin shadow-sm">
          <RefreshCw className="w-6 h-6 text-white" />
        </div>
        <div className="font-heading font-bold text-sm text-slate-900">
          Evaluating Pitch Readiness & Matching Funding Schemes...
        </div>
        <p className="font-sans text-xs text-slate-500">
          Executing Groq Llama-3.3 evaluation pipeline...
        </p>
      </div>
    );
  }

  if (error || !data || !data.startup) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="p-6 bg-red-50 border border-red-200 rounded-md max-w-xl mx-auto space-y-4">
          <AlertTriangle className="w-8 h-8 text-red-600 mx-auto" />
          <h2 className="font-heading font-bold text-base text-red-900">Evaluation Record Not Found</h2>
          <p className="font-sans text-xs text-red-700">{error || "Could not load evaluation data."}</p>
          <Link to="/" className="vantage-btn-primary inline-flex">
            <ArrowLeft className="w-4 h-4" /> Return to Proposal Form
          </Link>
        </div>
      </div>
    );
  }

  const { startup, evaluation } = data;
  const score = evaluation ? evaluation.readinessScore : 0;

  // Determine score color styling according to design.md
  let scoreBadgeClass = "vantage-badge-warning";
  let scoreColorText = "text-amber-700";
  let statusText = "MODERATE READINESS";

  if (score >= 75) {
    scoreBadgeClass = "vantage-badge-success";
    scoreColorText = "text-emerald-700";
    statusText = "HIGH READINESS";
  } else if (score < 50) {
    scoreBadgeClass = "vantage-badge-danger";
    scoreColorText = "text-red-700";
    statusText = "NEEDS IMPROVEMENT";
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Navigation Top */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="font-sans text-xs font-semibold text-slate-600 hover:text-blue-700 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4 text-blue-700" /> Back to Proposal Input
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsImproving(!isImproving)}
            className="vantage-btn-secondary text-xs"
          >
            <Edit3 className="w-4 h-4 text-blue-700" />
            <span>{isImproving ? "Close Pitch Editor" : "Refine Pitch & Recalculate"}</span>
          </button>
        </div>
      </div>

      {/* Main Score Header Card */}
      <div className="vantage-card p-6 sm:p-8 space-y-6 relative overflow-hidden bg-white border border-slate-200">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left: Score Gauge / Badge */}
          <div className="flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto text-center sm:text-left">
            <div className="relative shrink-0">
              <div className="w-32 h-32 sm:w-36 sm:h-36 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center shadow-xs">
                <span className="font-heading text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Readiness</span>
                <span className={`font-mono text-4xl sm:text-5xl font-bold my-1 ${scoreColorText}`}>
                  {score}
                </span>
                <span className="font-mono text-[10px] text-slate-400">OUT OF 100</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="inline-block">
                <span className={`vantage-badge ${scoreBadgeClass}`}>
                  {statusText}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-heading font-bold text-slate-900">
                {startup.startupName}
              </h1>
              <div className="flex flex-wrap items-center gap-2 font-sans text-xs text-slate-600">
                <span className="bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                  Founder: <strong className="text-slate-900">{startup.founderName}</strong>
                </span>
                <span className="bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                  Sector: <strong className="text-blue-700">{startup.sector}</strong>
                </span>
                <span className="bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                  Stage: <strong className="text-slate-900">{startup.stage}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Metrics summary */}
          <div className="grid grid-cols-2 gap-4 w-full lg:w-72 bg-slate-50 p-4 rounded-md border border-slate-200">
            <div>
              <div className="font-sans text-xs font-semibold text-slate-500 flex items-center gap-1 uppercase tracking-wider">
                <DollarSign className="w-3.5 h-3.5 text-blue-700" /> Funding Ask
              </div>
              <div className="font-mono text-lg font-bold text-slate-900 mt-1">₹{startup.fundingAskLakhs}L</div>
            </div>
            <div>
              <div className="font-sans text-xs font-semibold text-slate-500 flex items-center gap-1 uppercase tracking-wider">
                <Users className="w-3.5 h-3.5 text-slate-600" /> Team Size
              </div>
              <div className="font-mono text-lg font-bold text-slate-900 mt-1">{startup.teamSize} Members</div>
            </div>
          </div>

        </div>

        {/* Score Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-sans font-medium text-slate-600">
            <span>Funding Readiness Level</span>
            <span className="font-mono">{score}% Match Index</span>
          </div>
          <div className="vantage-progress-outer">
            <div className="vantage-progress-inner" style={{ width: `${score}%` }}></div>
          </div>
        </div>

        {/* Executive Summary */}
        {evaluation && evaluation.summary && (
          <div className="p-4 bg-slate-50 border-l-4 border-blue-700 rounded-r-md font-sans text-sm text-slate-800">
            <span className="font-heading font-bold text-xs text-slate-900 block mb-1 uppercase tracking-wider">Executive Verdict:</span>
            "{evaluation.summary}"
          </div>
        )}

      </div>

      {/* IMPROVEMENT LOOP INTERACTIVE DRAWER */}
      {isImproving && (
        <div className="vantage-card p-6 sm:p-8 space-y-4 bg-slate-50 border-slate-300">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="font-heading font-bold text-sm text-slate-900 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-blue-700" />
              Proposal Optimization: Refine & Resubmit Pitch
            </div>
            <button
              onClick={() => setIsImproving(false)}
              className="text-xs font-sans text-slate-500 hover:text-slate-900"
            >
              ✕ Close
            </button>
          </div>

          <p className="font-sans text-xs text-slate-600">
            Address identified weaknesses or missing financial projections below to recalculate your readiness score.
          </p>

          <form onSubmit={handleResubmitImprovedPitch} className="space-y-4">
            <textarea
              rows="6"
              value={improvedPitch}
              onChange={(e) => setImprovedPitch(e.target.value)}
              className="vantage-input text-sm"
              placeholder="Refine pitch details here..."
            ></textarea>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsImproving(false)}
                className="px-3.5 py-2 font-sans text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={resubmitting}
                className="vantage-btn-primary text-xs"
              >
                {resubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Recalculating Score...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Recalculate Readiness Score</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4-GRID EXPLAINABLE EVALUATION SECTION */}
      {evaluation && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Strengths */}
          <div className="vantage-card p-6 space-y-4 bg-white border-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="font-heading font-bold text-xs text-slate-900 uppercase tracking-wider">Key Strengths</h3>
            </div>
            <ul className="space-y-2 font-sans text-xs">
              {evaluation.strengths && evaluation.strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-700 bg-emerald-50/60 p-3 rounded border border-emerald-100">
                  <span className="text-emerald-700 font-bold">✓</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="vantage-card p-6 space-y-4 bg-white border-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <h3 className="font-heading font-bold text-xs text-slate-900 uppercase tracking-wider">Identified Weaknesses</h3>
            </div>
            <ul className="space-y-2 font-sans text-xs">
              {evaluation.weaknesses && evaluation.weaknesses.map((wk, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-700 bg-amber-50/60 p-3 rounded border border-amber-100">
                  <span className="text-amber-700 font-bold">!</span>
                  <span>{wk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Risks */}
          <div className="vantage-card p-6 space-y-4 bg-white border-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <ShieldAlert className="w-5 h-5 text-red-600" />
              <h3 className="font-heading font-bold text-xs text-slate-900 uppercase tracking-wider">Investment Risks</h3>
            </div>
            <ul className="space-y-2 font-sans text-xs">
              {evaluation.risks && evaluation.risks.map((rk, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-700 bg-red-50/60 p-3 rounded border border-red-100">
                  <span className="text-red-700 font-bold">⚡</span>
                  <span>{rk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actionable Suggestions */}
          <div className="vantage-card p-6 space-y-4 bg-white border-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <Lightbulb className="w-5 h-5 text-blue-700" />
              <h3 className="font-heading font-bold text-xs text-slate-900 uppercase tracking-wider">Actionable Recommendations</h3>
            </div>
            <ul className="space-y-2 font-sans text-xs">
              {evaluation.improvementSuggestions && evaluation.improvementSuggestions.map((sug, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-700 bg-blue-50/60 p-3 rounded border border-blue-100">
                  <span className="text-blue-700 font-bold">→</span>
                  <span>{sug}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      )}

      {/* MATCHED FUNDING OPPORTUNITIES SECTION */}
      <div className="space-y-6 pt-4">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-heading font-bold text-lg text-slate-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-700" />
              Matched Funding Opportunities ({matches.length})
            </h2>
            <p className="font-sans text-xs text-slate-500 mt-1">
              Deterministic rule-based matching based on sector focus, stage eligibility, and ticket size range.
            </p>
          </div>
          <span className="vantage-badge vantage-badge-secondary">
            Verified Indian Schemes
          </span>
        </div>

        {matches.length === 0 ? (
          <div className="vantage-card p-8 text-center text-slate-500 font-sans text-sm">
            No specific funding opportunities matched your sector and ask criteria. Try adjusting your ask or stage in the proposal form.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {matches.map((item, idx) => {
              const opp = item.opportunity;
              return (
                <div 
                  key={opp._id || idx}
                  className={`vantage-card p-6 space-y-4 bg-white ${item.isExactMatch ? 'border-2 border-emerald-600 shadow-xs' : ''}`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="vantage-badge vantage-badge-primary">
                          {opp.type}
                        </span>
                        {item.isExactMatch && (
                          <span className="vantage-badge vantage-badge-success">
                            ★ High Compatibility
                          </span>
                        )}
                        <span className="text-xs font-sans text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" /> {opp.region}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-base text-slate-900">{opp.name}</h3>
                    </div>

                    <div className="text-left md:text-right bg-slate-50 p-3 rounded-md border border-slate-200 shrink-0">
                      <div className="font-sans text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Ticket Size Range</div>
                      <div className="font-mono text-sm font-bold text-slate-900">
                        ₹{opp.ticketSizeMinLakhs}L – ₹{opp.ticketSizeMaxLakhs}L
                      </div>
                    </div>
                  </div>

                  <p className="font-sans text-xs text-slate-600 leading-relaxed">
                    {opp.description}
                  </p>

                  {/* WHY MATCHED REASON BANNER */}
                  <div className="p-3 bg-slate-50 border-l-4 border-blue-700 rounded-r-md font-sans text-xs text-slate-800">
                    <span className="font-heading font-bold text-[10px] text-slate-900 block mb-0.5 uppercase tracking-wider">
                      Matching Rationale:
                    </span>
                    {item.whyMatched}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1 font-sans text-xs text-slate-500">
                    <span>Sectors: <strong className="text-slate-900">{opp.sectorFocus.join(', ')}</strong></span>
                    <span>•</span>
                    <span>Stages: <strong className="text-slate-900">{opp.stageFocus.join(', ')}</strong></span>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
}

