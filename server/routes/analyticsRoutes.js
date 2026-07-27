const express = require('express');
const router = express.Router();
const Startup = require('../models/Startup');
const Evaluation = require('../models/Evaluation');

// GET /api/analytics/overview - Aggregate stats
router.get('/overview', async (req, res) => {
  try {
    const totalStartups = await Startup.countDocuments();
    
    // 1. Sector Breakdown
    const sectorStats = await Startup.aggregate([
      { $group: { _id: "$sector", count: { $sum: 1 }, avgAsk: { $avg: "$fundingAskLakhs" } } },
      { $project: { sector: "$_id", count: 1, avgAsk: { $round: ["$avgAsk", 1] }, _id: 0 } },
      { $sort: { count: -1 } }
    ]);

    // 2. Avg Funding Ask
    const askResult = await Startup.aggregate([
      { $group: { _id: null, avgFundingAsk: { $avg: "$fundingAskLakhs" } } }
    ]);
    const avgFundingAskLakhs = askResult.length > 0 ? Math.round(askResult[0].avgFundingAsk * 10) / 10 : 0;

    // 3. Avg Readiness Score & Score Distribution
    const scoreResult = await Evaluation.aggregate([
      { $group: { _id: null, avgScore: { $avg: "$readinessScore" }, totalEvaluated: { $sum: 1 } } }
    ]);
    const avgReadinessScore = scoreResult.length > 0 ? Math.round(scoreResult[0].avgScore) : 0;

    // Bucket scores into ranges: [0-25], [26-50], [51-75], [76-100]
    const evaluations = await Evaluation.find({}, 'readinessScore');
    const scoreDistribution = {
      '0-25': 0,
      '26-50': 0,
      '51-75': 0,
      '76-100': 0
    };

    evaluations.forEach(ev => {
      const score = ev.readinessScore;
      if (score <= 25) scoreDistribution['0-25']++;
      else if (score <= 50) scoreDistribution['26-50']++;
      else if (score <= 75) scoreDistribution['51-75']++;
      else scoreDistribution['76-100']++;
    });

    // Stage breakdown
    const stageStats = await Startup.aggregate([
      { $group: { _id: "$stage", count: { $sum: 1 } } },
      { $project: { stage: "$_id", count: 1, _id: 0 } }
    ]);

    res.json({
      totalStartups,
      avgReadinessScore,
      avgFundingAskLakhs,
      sectorStats,
      scoreDistribution,
      stageStats
    });
  } catch (error) {
    console.error("Error fetching analytics overview:", error);
    res.status(500).json({ error: "Failed to load analytics: " + error.message });
  }
});

module.exports = router;
