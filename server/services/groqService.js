const Groq = require('groq-sdk');

function constructPrompt(startup) {
  return `You are an expert startup investment analyst evaluating a startup proposal for funding readiness.
Given the startup's details below, respond ONLY with valid JSON (no markdown, no preamble, no
trailing text) matching this exact schema:

{
  "readinessScore": <integer 0-100>,
  "strengths": [<3-5 short strings>],
  "weaknesses": [<3-5 short strings>],
  "risks": [<2-4 short strings>],
  "improvementSuggestions": [<3-5 short, actionable strings>],
  "summary": "<one sentence overall verdict>"
}

Startup details:
Name: ${startup.startupName}
Sector: ${startup.sector}
Stage: ${startup.stage}
Funding Ask: ₹${startup.fundingAskLakhs} lakhs
Team Size: ${startup.teamSize}
Pitch: ${startup.description}

Score based on: clarity of problem-solution fit, market size/scalability signal, team readiness
signal inferred from the description, financial ask reasonableness for the stated stage, and
overall proposal completeness. Be specific and reference details from the pitch itself — do not
give generic startup advice.`;
}

function parseAndValidateJson(rawText) {
  // Clean markdown code fence formatting if present
  let cleaned = rawText.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
  }

  // Find first { and last }
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }

  const parsed = JSON.parse(cleaned);

  // Validate fields
  let score = parseInt(parsed.readinessScore, 10);
  if (isNaN(score)) score = 70;
  score = Math.max(0, Math.min(100, score));

  return {
    readinessScore: score,
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String) : ["Clear sector positioning"],
    weaknesses: Array.isArray(parsed.weaknesses) ? parsed.weaknesses.map(String) : ["Gaps in competitive moat clarity"],
    risks: Array.isArray(parsed.risks) ? parsed.risks.map(String) : ["Execution risk on market acquisition"],
    improvementSuggestions: Array.isArray(parsed.improvementSuggestions) ? parsed.improvementSuggestions.map(String) : ["Detail customer acquisition cost and unit economics"],
    summary: typeof parsed.summary === 'string' ? parsed.summary : "Promising proposal requiring further traction milestones."
  };
}

function generateFallbackEvaluation(startup) {
  // Safe heuristic fallback if API key is missing or network unavailable during demo
  const pitchLength = (startup.description || "").length;
  const isDetailed = pitchLength > 150;
  const isEarlyStage = ['Idea', 'Prototype/POC'].includes(startup.stage);

  let baseScore = isDetailed ? 74 : 58;
  if (startup.teamSize > 2) baseScore += 5;
  if (startup.fundingAskLakhs > 100 && isEarlyStage) baseScore -= 10;
  baseScore = Math.max(35, Math.min(92, baseScore));

  return {
    readinessScore: baseScore,
    strengths: [
      `Strong alignment with ${startup.sector} sector demands`,
      `Targeting active market segment with a team of ${startup.teamSize}`,
      `Clear funding requirement of ₹${startup.fundingAskLakhs}L for ${startup.stage} stage`
    ],
    weaknesses: [
      `Pitch text length (${pitchLength} chars) could provide deeper metric traction details`,
      `Competitive defensibility could be articulated with clearer Moat definitions`
    ],
    risks: [
      `Market adoption friction for new ${startup.sector} entry`,
      `Capital runway efficiency under stated funding ask`
    ],
    improvementSuggestions: [
      `Add explicit 12-month unit economic metrics and projected payback period`,
      `Specify key pilot customer testimonials or early letter-of-intent signals`,
      `Break down the ₹${startup.fundingAskLakhs}L ask into R&D vs Marketing allocation percentages`
    ],
    summary: `${startup.startupName} shows good foundational potential in ${startup.sector}, but needs clearer traction metrics to maximize investor interest.`
  };
}

async function evaluateStartupWithGroq(startup) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey.includes('your_groq_api_key')) {
    console.warn("GROQ_API_KEY not set or default placeholder. Using fallback rule engine for evaluation.");
    const fallback = generateFallbackEvaluation(startup);
    return {
      evaluationData: fallback,
      rawResponse: JSON.stringify(fallback)
    };
  }

  const groq = new Groq({ apiKey });
  const prompt = constructPrompt(startup);

  let attempts = 0;
  const maxAttempts = 2; // 1 initial + 1 retry on malformed JSON
  let lastError = null;

  while (attempts < maxAttempts) {
    attempts++;
    try {
      const response = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.2,
        response_format: { type: "json_object" }
      });

      const rawText = response.choices[0]?.message?.content || "";
      const evaluationData = parseAndValidateJson(rawText);

      return {
        evaluationData,
        rawResponse: rawText
      };
    } catch (err) {
      console.error(`Groq API evaluation attempt ${attempts} failed:`, err.message);
      lastError = err;
    }
  }

  // If retries fail, return fallback so pipeline does not crash
  console.warn("Groq API calls failed after retry, utilizing fallback analyzer.");
  const fallback = generateFallbackEvaluation(startup);
  return {
    evaluationData: fallback,
    rawResponse: `Fallback engine triggered due to error: ${lastError ? lastError.message : 'Unknown error'}`
  };
}
module.exports = {
  evaluateStartupWithGroq,
  constructPrompt,
  parseAndValidateJson
};
