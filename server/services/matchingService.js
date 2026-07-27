const FundingOpportunity = require('../models/FundingOpportunity');

/**
 * Computes ranked matches for a startup against seeded funding opportunities.
 * @param {Object} startup - Startup document
 * @returns {Promise<Array>} List of matched opportunities with score & whyMatched reason
 */
async function getRankedMatchesForStartup(startup) {
  const opportunities = await FundingOpportunity.find({});
  const matches = [];

  const startupSector = startup.sector;
  const startupStage = startup.stage;
  const startupAsk = startup.fundingAskLakhs;

  for (const opp of opportunities) {
    let matchScore = 0;
    const reasons = [];

    // 1. Sector Overlap
    const sectorMatch = opp.sectorFocus.includes("All") || opp.sectorFocus.includes(startupSector);
    if (sectorMatch) {
      matchScore += 3;
      reasons.push(`sector (${startupSector})`);
    }

    // 2. Stage Overlap
    const stageMatch = opp.stageFocus.includes("All") || opp.stageFocus.includes(startupStage);
    if (stageMatch) {
      matchScore += 3;
      reasons.push(`stage (${startupStage})`);
    }

    // 3. Ticket Size Match (exact or within 20% tolerance)
    const minTicket = opp.ticketSizeMinLakhs;
    const maxTicket = opp.ticketSizeMaxLakhs;
    
    // 20% tolerance range
    const minWithTolerance = minTicket * 0.8;
    const maxWithTolerance = maxTicket * 1.2;

    const exactAskMatch = startupAsk >= minTicket && startupAsk <= maxTicket;
    const tolerantAskMatch = startupAsk >= minWithTolerance && startupAsk <= maxWithTolerance;

    let askReason = "";
    if (exactAskMatch) {
      matchScore += 4;
      askReason = `your ₹${startupAsk}L ask fits perfectly within their ₹${minTicket}–₹${maxTicket}L range`;
    } else if (tolerantAskMatch) {
      matchScore += 2;
      askReason = `your ₹${startupAsk}L ask is near their ₹${minTicket}–₹${maxTicket}L target range`;
    }

    // Must match at least 1 core criterion (sector or stage or ask)
    if (matchScore >= 6) {
      // Build human readable "why matched" string
      let whyMatched = "";
      if (reasons.length > 0) {
        whyMatched += `Matches on ${reasons.join(" and ")}`;
      } else {
        whyMatched += "Partial match on criteria";
      }

      if (askReason) {
        whyMatched += `; ${askReason}.`;
      } else {
        whyMatched += `. (Target range: ₹${minTicket}–₹${maxTicket}L).`;
      }

      matches.push({
        opportunity: opp,
        matchScore,
        whyMatched,
        isExactMatch: exactAskMatch && sectorMatch && stageMatch
      });
    }
  }

  // Sort by match score descending
  matches.sort((a, b) => b.matchScore - a.matchScore);

  return matches.slice(0, 8);
}

module.exports = {
  getRankedMatchesForStartup
};
