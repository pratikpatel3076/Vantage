const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });
if (!process.env.MONGODB_URI) {
  dotenv.config({ path: path.join(__dirname, '../.env') });
}

const { evaluateStartupWithGroq } = require('./services/groqService');

async function testGroqCall() {
  console.log("==========================================");
  console.log("BUILD ORDER STEP 2: Groq End-to-End Test");
  console.log("==========================================");

  const dummyStartup = {
    startupName: "AgriPulse Sensor Tech",
    sector: "Agritech",
    stage: "Prototype/POC",
    fundingAskLakhs: 15,
    teamSize: 3,
    description: "Developing IoT soil nitrate sensors with mobile alerts for smallholder farmers in Telangana to optimize fertilizer usage."
  };

  console.log("Testing dummy payload:", JSON.stringify(dummyStartup, null, 2));

  try {
    const result = await evaluateStartupWithGroq(dummyStartup);
    console.log("\n--- GROQ EVALUATION RESULT ---");
    console.log("Readiness Score:", result.evaluationData.readinessScore);
    console.log("Strengths:", result.evaluationData.strengths);
    console.log("Weaknesses:", result.evaluationData.weaknesses);
    console.log("Risks:", result.evaluationData.risks);
    console.log("Suggestions:", result.evaluationData.improvementSuggestions);
    console.log("Summary:", result.evaluationData.summary);
    console.log("\nRaw Response snippet:", result.rawResponse.substring(0, 150) + "...");
    console.log("==========================================");
    console.log("STEP 2 PASSED SUCCESSFULLY!");
    console.log("==========================================");
  } catch (err) {
    console.error("Step 2 Failed:", err);
    process.exit(1);
  }
}

testGroqCall();
