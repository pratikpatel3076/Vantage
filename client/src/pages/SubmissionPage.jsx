import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, CheckCircle2, AlertCircle, RefreshCw, Layers, Sliders, FileText } from 'lucide-react';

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
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Hero Header */}
      <div className="vantage-card p-6 sm:p-8 bg-white border border-slate-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 font-sans font-semibold text-xs rounded">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
              Institutional Funding Readiness & Matching Engine
            </div>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 leading-tight">
              Evaluate Startup Pitch & Unlock Funding
            </h1>
            <p className="text-slate-600 font-sans text-sm leading-relaxed">
              Submit your startup proposal for automated institutional evaluation. Generate a readiness score (0–100), identify key risks and improvement areas, and evaluate fit with Indian government schemes, grants, incubators, and investors.
            </p>
          </div>

          <div className="vantage-card-dotted p-4 w-full md:w-auto text-center space-y-1.5 bg-slate-50 border-slate-300 shrink-0">
            <div className="font-heading font-bold text-xs text-slate-800 uppercase tracking-wider">Evaluation Presets</div>
            <div className="text-xs text-slate-500 font-sans">1-Click Benchmark Startups</div>
            <div className="text-xs text-slate-700 font-sans font-semibold flex items-center justify-center gap-1 mt-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified Scheme Criteria
            </div>
          </div>
        </div>
      </div>

      {/* Preset Launcher */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-700" /> Sample Benchmark Presets:
          </label>
          <span className="text-xs font-sans text-slate-500">Select a pre-populated proposal to test analysis</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DEMO_PRESETS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => loadPreset(preset)}
              className="text-left p-4 bg-white border border-slate-200 rounded-md hover:border-blue-600 hover:shadow-sm transition-all group cursor-pointer"
            >
              <div className="font-heading text-xs font-bold text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                {preset.label}
              </div>
              <div className="text-xs text-slate-500 mt-1 flex items-center justify-between font-sans">
                <span>{preset.sector} • {preset.stage}</span>
                <span className="text-slate-900 font-mono font-semibold">₹{preset.fundingAskLakhs}L</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="vantage-card p-6 sm:p-8 space-y-6 bg-white">
        
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <h2 className="font-heading font-bold text-base text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-700" /> Startup Proposal Submission Form
          </h2>
          <span className="text-xs font-sans text-slate-500 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Direct Analyst Intake
          </span>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-md text-red-800 font-sans text-xs flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Validation Error: </span> {error}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Founder Name */}
          <div className="space-y-2">
            <label className="block font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider">
              Founder / Applicant Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="founderName"
              value={formData.founderName}
              onChange={handleInputChange}
              placeholder="e.g. Aarav Sharma"
              required
              className="vantage-input text-sm"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="block font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g. founder@startup.io"
              required
              className="vantage-input text-sm"
            />
          </div>

          {/* Startup Name */}
          <div className="space-y-2">
            <label className="block font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider">
              Startup / Project Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="startupName"
              value={formData.startupName}
              onChange={handleInputChange}
              placeholder="e.g. PayFlow Technologies"
              required
              className="vantage-input text-sm"
            />
          </div>

          {/* Sector */}
          <div className="space-y-2">
            <label className="block font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider">
              Primary Sector <span className="text-red-500">*</span>
            </label>
            <select
              name="sector"
              value={formData.sector}
              onChange={handleInputChange}
              className="vantage-input text-sm"
            >
              {SECTORS.map(sec => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>

          {/* Stage */}
          <div className="space-y-2">
            <label className="block font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider">
              Development Stage <span className="text-red-500">*</span>
            </label>
            <select
              name="stage"
              value={formData.stage}
              onChange={handleInputChange}
              className="vantage-input text-sm"
            >
              {STAGES.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Funding Ask */}
          <div className="space-y-2">
            <label className="block font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider">
              Funding Ask (₹ Lakhs) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 font-mono font-semibold text-slate-500">₹</span>
              <input
                type="number"
                name="fundingAskLakhs"
                value={formData.fundingAskLakhs}
                onChange={handleInputChange}
                min="0"
                step="0.5"
                placeholder="25"
                required
                className="vantage-input text-sm pl-8 pr-20"
              />
              <span className="absolute right-3 top-2.5 font-sans text-xs text-slate-400">Lakhs INR</span>
            </div>
          </div>

          {/* Team Size */}
          <div className="space-y-2">
            <label className="block font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider">
              Current Team Size <span className="text-red-500">*</span>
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
              className="vantage-input text-sm"
            />
          </div>

        </div>

        {/* Pitch Description */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block font-heading font-semibold text-xs text-slate-700 uppercase tracking-wider">
              Pitch Description / Problem-Solution Summary <span className="text-red-500">*</span>
            </label>
            <span className="text-xs font-mono text-slate-500 font-medium">
              {formData.description.length} characters
            </span>
          </div>
          <textarea
            name="description"
            rows="6"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Describe your startup's core innovation, problem solved, target market, current traction/pilots, unit economics, and how funding will be utilized..."
            required
            className="vantage-input text-sm leading-relaxed"
          ></textarea>
          <p className="text-xs font-sans text-slate-500">
            Note: Include technical specifics, pilot traction metrics, customer feedback, and capital allocation plans for optimum evaluation accuracy.
          </p>
        </div>

        {/* Submit CTA */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
          <div className="text-xs font-sans text-slate-600 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Groq Llama-3.3 Evaluation & Scheme Match Engine
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`vantage-btn-primary w-full sm:w-auto ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Evaluating Proposal...</span>
              </>
            ) : (
              <>
                <span>Evaluate Pitch & Match Funds</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {loading && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-md space-y-2">
            <div className="font-heading font-semibold text-xs text-slate-900 flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-700" />
              AI Evaluation Pipeline Executing...
            </div>
            <div className="font-mono text-xs text-slate-700">
              {loadingStep}
            </div>
          </div>
        )}

      </form>

    </div>
  );
}

