import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, RefreshCw, Sparkles, DollarSign, Users, MapPin, Edit3 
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
      <div className="max-w-4xl mx-auto px-6 py-24 text-center space-y-6 animate-page-entrance">
        <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full mx-auto animate-spin"></div>
        <div className="font-serif font-semibold text-lg text-ink">
          Evaluating Pitch Readiness & Matching Funding Opportunities...
        </div>
        <p className="font-sans text-xs text-ink-muted">
          Executing Groq Llama-3.3 institutional evaluation pipeline...
        </p>
      </div>
    );
  }

  if (error || !data || !data.startup) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center space-y-6 animate-page-entrance">
        <div className="p-8 bg-surface border border-border rounded-card max-w-xl mx-auto space-y-4 shadow-card">
          <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-risk">Evaluation Error</div>
          <h2 className="font-serif font-semibold text-xl text-ink">Evaluation Record Not Found</h2>
          <p className="font-sans text-xs text-ink-muted">{error || "Could not retrieve evaluation data."}</p>
          <Link to="/" className="bg-accent text-white font-sans text-xs font-semibold px-4 py-2 rounded-btn inline-flex items-center gap-2 hover:bg-accent-hover transition-colors">
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" /> Return to Proposal Form
          </Link>
        </div>
      </div>
    );
  }

  const { startup, evaluation } = data;
  const score = evaluation ? evaluation.readinessScore : 0;

  // Determine score color according to DESIGN.md rule:
  // ≥75 positive green (#3A6B4A), 50-74 ink neutral (#1C1B19), <50 risk rust (#A6432E)
  let scoreColorClass = "text-ink";
  let statusText = "MODERATE READINESS";
  let statusBadgeClass = "border-border text-ink-muted bg-page";

  if (score >= 75) {
    scoreColorClass = "text-positive";
    statusText = "HIGH READINESS";
    statusBadgeClass = "border-positive/30 text-positive bg-positive/5";
  } else if (score < 50) {
    scoreColorClass = "text-risk";
    statusText = "NEEDS IMPROVEMENT";
    statusBadgeClass = "border-risk/30 text-risk bg-risk/5";
  }

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 space-y-12 animate-page-entrance">
      
      {/* Navigation Top */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <Link to="/" className="font-sans text-xs font-medium text-ink-muted hover:text-ink flex items-center gap-2 transition-colors">
          <ArrowLeft className="w-4 h-4 stroke-[1.5]" /> Back to Proposal Input
        </Link>

        <button
          onClick={() => setIsImproving(!isImproving)}
          className="border border-border bg-surface hover:bg-page text-ink text-xs font-medium px-3.5 py-2 rounded-btn transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Edit3 className="w-4 h-4 text-accent stroke-[1.5]" />
          <span>{isImproving ? "Close Pitch Editor" : "Refine Pitch & Recalculate"}</span>
        </button>
      </div>

      {/* Main Score Header Section (DESIGN.md Centerpiece) */}
      <div className="bg-surface border border-border rounded-card p-6 sm:p-10 shadow-card space-y-8">
        
        {/* Startup Title & Metadata Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-border pb-6">
          <div className="space-y-2">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Institutional Evaluation Record
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              {startup.startupName}
            </h1>
            <div className="flex flex-wrap items-center gap-3 font-sans text-xs text-ink-muted pt-1">
              <span>Founder: <strong className="text-ink font-medium">{startup.founderName}</strong></span>
              <span>·</span>
              <span>Sector: <strong className="text-accent font-medium">{startup.sector}</strong></span>
              <span>·</span>
              <span>Stage: <strong className="text-ink font-medium">{startup.stage}</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-6 bg-page p-4 rounded-btn border border-border shrink-0">
            <div>
              <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 stroke-[1.5] text-accent" /> Funding Ask
              </div>
              <div className="font-mono text-lg font-bold text-ink mt-0.5">₹{startup.fundingAskLakhs}L</div>
            </div>
            <div className="border-l border-border pl-6">
              <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center gap-1">
                <Users className="w-3.5 h-3.5 stroke-[1.5] text-ink-muted" /> Team Size
              </div>
              <div className="font-mono text-lg font-bold text-ink mt-0.5">{startup.teamSize}</div>
            </div>
          </div>
        </div>

        {/* The Score Reveal Layout (Exact DESIGN.md Specs) */}
        <div className="space-y-6">
          <div>
            <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted mb-2 flex items-center justify-between">
              <span>READINESS SCORE</span>
              <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-chip border ${statusBadgeClass}`}>
                {statusText}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className={`font-mono text-[4rem] font-bold leading-none tracking-tight ${scoreColorClass}`}>
                {score}
              </span>
              <span className="font-mono text-2xl font-bold text-ink-muted opacity-60">
                /100
              </span>
            </div>
          </div>

          {/* AI Executive Summary Verdict directly below score in Fraunces italic */}
          {evaluation && evaluation.summary && (
            <div className="pt-2">
              <p className="font-serif italic text-xl sm:text-2xl text-ink leading-snug">
                "{evaluation.summary}"
              </p>
            </div>
          )}

          {/* Functional Score Progress Bar */}
          <div className="space-y-1.5 pt-2">
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-700 ${
                  score >= 75 ? 'bg-positive' : score < 50 ? 'bg-risk' : 'bg-accent'
                }`}
                style={{ width: `${score}%` }}
              ></div>
            </div>
          </div>

        </div>

      </div>

      {/* IMPROVEMENT LOOP INTERACTIVE DRAWER */}
      {isImproving && (
        <div className="bg-surface border border-border rounded-card p-6 sm:p-8 space-y-4 shadow-card">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-accent stroke-[1.5]" />
              Proposal Optimization: Refine Pitch Narrative
            </div>
            <button
              onClick={() => setIsImproving(false)}
              className="text-xs font-sans text-ink-muted hover:text-ink cursor-pointer"
            >
              ✕ Close
            </button>
          </div>

          <p className="font-sans text-xs text-ink-muted">
            Address identified structural weaknesses or missing unit economics below to recalculate your readiness score.
          </p>

          <form onSubmit={handleResubmitImprovedPitch} className="space-y-4">
            <textarea
              rows="6"
              value={improvedPitch}
              onChange={(e) => setImprovedPitch(e.target.value)}
              className="bg-surface border border-border rounded-btn px-3.5 py-2.5 text-sm text-ink font-sans leading-relaxed focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full"
              placeholder="Refine pitch details here..."
            ></textarea>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsImproving(false)}
                className="px-3.5 py-2 font-sans text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={resubmitting}
                className="bg-accent hover:bg-accent-hover text-white text-xs font-semibold px-4 py-2 rounded-btn transition-colors flex items-center gap-2 cursor-pointer"
              >
                {resubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin stroke-[1.5]" />
                    <span>Recalculating Score...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 stroke-[1.5]" />
                    <span>Recalculate Score</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4-GRID EXPLAINABLE EVALUATION SECTION (EDITORIAL SIDEBAR NOTES PER DESIGN.MD) */}
      {evaluation && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Key Strengths */}
          <div className="space-y-3">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted block">
              KEY STRENGTHS
            </span>
            <div className="border-l-2 border-positive pl-4 space-y-3 py-1">
              {evaluation.strengths && evaluation.strengths.map((str, idx) => (
                <p key={idx} className="font-sans text-sm text-ink leading-relaxed">
                  {str}
                </p>
              ))}
            </div>
          </div>

          {/* Identified Weaknesses */}
          <div className="space-y-3">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted block">
              IDENTIFIED WEAKNESSES
            </span>
            <div className="border-l-2 border-risk pl-4 space-y-3 py-1">
              {evaluation.weaknesses && evaluation.weaknesses.map((wk, idx) => (
                <p key={idx} className="font-sans text-sm text-ink leading-relaxed">
                  {wk}
                </p>
              ))}
            </div>
          </div>

          {/* Investment Risks */}
          <div className="space-y-3">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted block">
              INVESTMENT RISKS
            </span>
            <div className="border-l-2 border-risk pl-4 space-y-3 py-1">
              {evaluation.risks && evaluation.risks.map((rk, idx) => (
                <p key={idx} className="font-sans text-sm text-ink leading-relaxed">
                  {rk}
                </p>
              ))}
            </div>
          </div>

          {/* Actionable Recommendations */}
          <div className="space-y-3">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted block">
              ACTIONABLE RECOMMENDATIONS
            </span>
            <div className="border-l-2 border-accent pl-4 space-y-3 py-1">
              {evaluation.improvementSuggestions && evaluation.improvementSuggestions.map((sug, idx) => (
                <p key={idx} className="font-sans text-sm text-ink leading-relaxed">
                  {sug}
                </p>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* MATCHED OPPORTUNITIES (EDITORIAL INDEX LIST PER DESIGN.MD) */}
      <div className="space-y-6 pt-4 border-t border-border">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif font-semibold text-xl text-ink">
              Matched Opportunities ({matches.length})
            </h2>
            <p className="font-sans text-xs text-ink-muted mt-1">
              Deterministic rule-based matching aligned with sector focus, stage eligibility, and ticket size range.
            </p>
          </div>
          <span className="font-mono text-xs text-ink-muted border border-border bg-page px-2.5 py-1 rounded-chip">
            Verified Indian Schemes
          </span>
        </div>

        {matches.length === 0 ? (
          <div className="p-8 text-center text-ink-muted font-sans text-sm border border-border rounded-card bg-surface">
            No specific funding opportunities matched your sector and ask criteria. Adjust proposal parameters to re-evaluate.
          </div>
        ) : (
          <div className="divide-y divide-border border-t border-b border-border">
            {matches.map((item, idx) => {
              const opp = item.opportunity;
              return (
                <div key={opp._id || idx} className="py-6 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <h3 className="font-sans text-base font-semibold text-ink">{opp.name}</h3>
                      <span className="font-sans text-xs text-ink-muted">
                        {opp.type} · {opp.region}
                      </span>
                      {item.isExactMatch && (
                        <span className="font-mono text-xs text-positive font-semibold">
                          ★ High Compatibility
                        </span>
                      )}
                    </div>

                    <div className="font-mono text-sm font-bold text-ink shrink-0">
                      ₹{opp.ticketSizeMinLakhs}L – ₹{opp.ticketSizeMaxLakhs}L
                    </div>
                  </div>

                  <p className="font-sans text-sm text-ink-muted leading-relaxed">
                    {opp.description}
                  </p>

                  <div className="p-3 bg-page border-l-2 border-accent rounded-r-btn font-sans text-xs text-ink">
                    <span className="font-sans font-semibold text-ink-muted uppercase tracking-[0.08em] block mb-0.5 text-[10px]">
                      Matching Rationale:
                    </span>
                    {item.whyMatched}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-sans text-xs text-ink-muted pt-1">
                    <span>Sectors: <strong className="text-ink font-medium">{opp.sectorFocus.join(', ')}</strong></span>
                    <span>·</span>
                    <span>Stages: <strong className="text-ink font-medium">{opp.stageFocus.join(', ')}</strong></span>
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

