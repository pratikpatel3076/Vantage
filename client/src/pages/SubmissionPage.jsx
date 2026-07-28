import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, CheckCircle2, AlertCircle, RefreshCw, Layers, Sliders } from 'lucide-react';

const SECTORS = ['Fintech', 'Healthtech', 'Edtech', 'Agritech', 'SaaS', 'DeepTech', 'Climate', 'Consumer', 'Other'];
const STAGES = ['Idea', 'Prototype/POC', 'MVP', 'Early Revenue', 'Growth'];

const DEMO_PRESETS = [
  {
    label: "Fintech Micro-Lending API",
    founderName: "Aarav Sharma",
    email: "aarav@payflow.io",
    startupName: "PayFlow Fintech",
    sector: "Fintech",
    stage: "MVP",
    fundingAskLakhs: 25,
    teamSize: 4,
    description: "We are building an AI-driven micro-lending API tailored for B2B merchant and e-commerce platforms. Our platform evaluates alternative telemetry data (transaction frequency, settlement history, cash flow signals) to make instant sub-₹5,000 credit decisions with 94% accuracy. We have integrated 2 regional pilot partners with ₹4.2L monthly GMV processed, and are seeking ₹25L seed funding to acquire NBFC co-lending licenses and expand engineer hiring."
  },
  {
    label: "AgriTech Sensor Platform",
    founderName: "Priya Reddy",
    email: "priya@cropmind.in",
    startupName: "CropMind Sensing",
    sector: "Agritech",
    stage: "Prototype/POC",
    fundingAskLakhs: 15,
    teamSize: 3,
    description: "CropMind develops low-cost IoT soil nitrate and moisture hardware sensors for smallholder cotton farmers in Telangana. Our handheld device connects to an offline-first mobile app providing localized fertigation recommendations. We have validated 12 farmer field trials demonstrating a 22% reduction in fertilizer spending. Seeking ₹15L grant/seed capital to manufacture 100 pilot sensor units and secure IP patents."
  },
  {
    label: "DeepTech Quantum Security",
    founderName: "Dr. Vikram Seth",
    email: "vikram@quantrum.tech",
    startupName: "Quantrum Cryptographic Systems",
    sector: "DeepTech",
    stage: "Idea",
    fundingAskLakhs: 50,
    teamSize: 2,
    description: "Quantrum is developing post-quantum cryptographic software libraries to safeguard financial institution transactions against quantum computing decryption threats. Our proprietary lattice-based encryption algorithm achieves 4x lower latency than standard Kyber implementations. We are applying for initial grant funding of ₹50L to complete bench testing and peer-reviewed benchmark publications."
  },
  {
    label: "SaaS Enterprise Automation",
    founderName: "Neha Gupta",
    email: "neha@flowops.ai",
    startupName: "FlowOps AI",
    sector: "SaaS",
    stage: "Early Revenue",
    fundingAskLakhs: 80,
    teamSize: 6,
    description: "FlowOps AI provides autonomous invoice auditing and procurement matching for Indian mid-market manufacturing companies. By parsing unstructured WhatsApp invoices and GST portal filings, we reduce reconciliation turnaround from 5 days to 2 minutes. Currently generating ₹1.8L MRR across 14 paying B2B customers. Seeking ₹80L early-revenue capital to build out enterprise sales teams in Mumbai and Bengaluru."
  }
];

export default function SubmissionPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    founderName: '',
    email: '',
    startupName: '',
    sector: 'Fintech',
    stage: 'MVP',
    fundingAskLakhs: 25,
    teamSize: 3,
    description: ''
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const loadPreset = (preset) => {
    setFormData({
      founderName: preset.founderName,
      email: preset.email,
      startupName: preset.startupName,
      sector: preset.sector,
      stage: preset.stage,
      fundingAskLakhs: preset.fundingAskLakhs,
      teamSize: preset.teamSize,
      description: preset.description
    });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.founderName || !formData.email || !formData.startupName || !formData.description) {
      setError("Please fill in all required proposal fields.");
      return;
    }

    if (formData.description.trim().length < 40) {
      setError("Pitch description should be at least 40 characters for accurate AI evaluation.");
      return;
    }

    setLoading(true);
    setLoadingStep("1/3 Initializing proposal submission...");

    try {
      setTimeout(() => setLoadingStep("2/3 Invoking Server-side Groq Llama-3.3-70B AI Evaluator..."), 800);
      setTimeout(() => setLoadingStep("3/3 Computing India-Specific Funding Opportunity Matches..."), 2000);

      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit proposal");
      }

      // Navigate to results page
      navigate(`/results/${data.startup._id}`);
    } catch (err) {
      console.error("Submission error:", err);
      setError(err.message || "An unexpected error occurred while processing your startup proposal.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 space-y-12 animate-page-entrance">
      
      {/* Hero Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-accent stroke-[1.5]" />
          Institutional Readiness & Opportunity Evaluation
        </div>
        <h1 className="font-serif text-[2.75rem] font-semibold leading-[1.1] text-ink tracking-tight">
          Evaluate Startup Pitch & Unlock Capital
        </h1>
        <p className="font-sans text-base text-ink-muted leading-relaxed">
          Submit your startup proposal for automated institutional evaluation. Generate a readiness score (0–100), identify structural risks, and evaluate alignment with Indian government schemes, grants, incubators, and investors.
        </p>
      </div>

      {/* Preset Launcher */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
          <div className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted flex items-center gap-2">
            <Sliders className="w-4 h-4 text-accent stroke-[1.5]" />
            Sample Benchmark Presets
          </div>
          <span className="text-xs font-sans text-ink-muted">Select a pre-populated proposal to run evaluation</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEMO_PRESETS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => loadPreset(preset)}
              className="text-left p-5 bg-surface border border-border rounded-card hover:border-accent hover:shadow-card-hover transition-all duration-150 group cursor-pointer space-y-2"
            >
              <div className="font-sans text-sm font-semibold text-ink group-hover:text-accent transition-colors truncate">
                {preset.label}
              </div>
              <div className="text-xs text-ink-muted flex items-center justify-between font-sans pt-1">
                <span>{preset.sector} · {preset.stage}</span>
                <span className="text-ink font-mono font-semibold">₹{preset.fundingAskLakhs}L</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-card p-6 sm:p-10 space-y-8 shadow-card">
        
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-serif font-semibold text-xl text-ink flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-accent stroke-[1.5]" /> Proposal Intake Form
          </h2>
          <span className="text-xs font-sans text-ink-muted flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-positive stroke-[1.5]" /> Direct Institutional Intake
          </span>
        </div>

        {error && (
          <div className="p-4 bg-page border border-risk/30 rounded-btn text-risk font-sans text-xs flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-risk shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <span className="font-semibold">Validation Notice: </span> {error}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Founder Name */}
          <div className="space-y-2">
            <label className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Founder / Applicant Name <span className="text-risk">*</span>
            </label>
            <input
              type="text"
              name="founderName"
              value={formData.founderName}
              onChange={handleInputChange}
              placeholder="e.g. Aarav Sharma"
              required
              className="bg-surface border border-border rounded-btn px-3.5 py-2.5 text-sm text-ink font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Email Address <span className="text-risk">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g. founder@startup.io"
              required
              className="bg-surface border border-border rounded-btn px-3.5 py-2.5 text-sm text-ink font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full"
            />
          </div>

          {/* Startup Name */}
          <div className="space-y-2">
            <label className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Startup / Venture Name <span className="text-risk">*</span>
            </label>
            <input
              type="text"
              name="startupName"
              value={formData.startupName}
              onChange={handleInputChange}
              placeholder="e.g. PayFlow Technologies"
              required
              className="bg-surface border border-border rounded-btn px-3.5 py-2.5 text-sm text-ink font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full"
            />
          </div>

          {/* Sector */}
          <div className="space-y-2">
            <label className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Primary Sector <span className="text-risk">*</span>
            </label>
            <select
              name="sector"
              value={formData.sector}
              onChange={handleInputChange}
              className="bg-surface border border-border rounded-btn px-3.5 py-2.5 text-sm text-ink font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full cursor-pointer"
            >
              {SECTORS.map(sec => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>

          {/* Stage */}
          <div className="space-y-2">
            <label className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Development Stage <span className="text-risk">*</span>
            </label>
            <select
              name="stage"
              value={formData.stage}
              onChange={handleInputChange}
              className="bg-surface border border-border rounded-btn px-3.5 py-2.5 text-sm text-ink font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full cursor-pointer"
            >
              {STAGES.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Funding Ask */}
          <div className="space-y-2">
            <label className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Funding Ask (₹ Lakhs) <span className="text-risk">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 font-mono font-medium text-ink-muted">₹</span>
              <input
                type="number"
                name="fundingAskLakhs"
                value={formData.fundingAskLakhs}
                onChange={handleInputChange}
                min="0"
                step="0.5"
                placeholder="25"
                required
                className="bg-surface border border-border rounded-btn pl-8 pr-24 py-2.5 text-sm text-ink font-mono focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full"
              />
              <span className="absolute right-3.5 top-2.5 font-sans text-xs text-ink-muted">Lakhs INR</span>
            </div>
          </div>

          {/* Team Size */}
          <div className="space-y-2 md:col-span-2 sm:w-1/2">
            <label className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Current Team Size <span className="text-risk">*</span>
            </label>
            <input
              type="number"
              name="teamSize"
              value={formData.teamSize}
              onChange={handleInputChange}
              min="1"
              max="500"
              placeholder="3"
              required
              className="bg-surface border border-border rounded-btn px-3.5 py-2.5 text-sm text-ink font-mono focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full"
            />
          </div>

        </div>

        {/* Pitch Description */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Pitch Description & Problem-Solution Overview <span className="text-risk">*</span>
            </label>
            <span className="text-xs font-mono text-ink-muted">
              {formData.description.length} chars
            </span>
          </div>
          <textarea
            name="description"
            rows="6"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Detail your venture's core innovation, target market, current traction/pilots, unit economics, and capital allocation plan..."
            required
            className="bg-surface border border-border rounded-btn px-3.5 py-2.5 text-sm text-ink font-sans leading-relaxed focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150 w-full"
          ></textarea>
          <p className="text-xs font-sans text-ink-muted">
            Provide technical specifics, pilot traction metrics, customer feedback, and capital deployment milestones for optimal analytical precision.
          </p>
        </div>

        {/* Submit CTA */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border">
          <div className="text-xs font-sans text-ink-muted flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-positive stroke-[1.5]" />
            Groq Llama-3.3 Evaluation Engine
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`bg-accent hover:bg-accent-hover active:bg-accent/95 text-white font-sans text-sm font-semibold px-6 py-3 rounded-btn transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin stroke-[1.5]" />
                <span>Evaluating Proposal...</span>
              </>
            ) : (
              <>
                <span>Evaluate Proposal</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </>
            )}
          </button>
        </div>

        {loading && (
          <div className="p-5 bg-page border border-border rounded-btn space-y-2">
            <div className="font-sans font-semibold text-xs text-ink flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-accent stroke-[1.5]" />
              Institutional Evaluation Pipeline Active
            </div>
            <div className="font-mono text-xs text-ink-muted">
              {loadingStep}
            </div>
          </div>
        )}

      </form>

    </div>
  );
}

