const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });
if (!process.env.MONGODB_URI) {
  dotenv.config({ path: path.join(__dirname, '../.env') });
}

console.log("GROQ key loaded:", process.env.GROQ_API_KEY ? `${process.env.GROQ_API_KEY.slice(0,6)}...` : "MISSING");

const startupRoutes = require('./routes/startupRoutes');
const opportunityRoutes = require('./routes/opportunityRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const FundingOpportunity = require('./models/FundingOpportunity');
const { seedOpportunities } = require('./seed/seedOpportunities');
const { evaluateStartupWithGroq } = require('./services/groqService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/startups', startupRoutes);
app.use('/api/opportunities', opportunityRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Vantage Funding Intelligence API Running',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Step 2 test endpoint: Test Groq call against hardcoded dummy payload
app.post('/api/test-groq', async (req, res) => {
  try {
    const dummyStartup = {
      startupName: "PayArcade",
      sector: "Fintech",
      stage: "MVP",
      fundingAskLakhs: 25,
      teamSize: 4,
      description: "We are building an AI-powered micro-lending API for gaming platforms that enables instant in-game credit decisions using alternative telemetry data."
    };

    console.log("Running Step 2: Groq end-to-end dummy test...");
    const result = await evaluateStartupWithGroq(dummyStartup);
    res.json({
      success: true,
      dummyInput: dummyStartup,
      evaluation: result.evaluationData,
      rawModelResponse: result.rawResponse
    });
  } catch (error) {
    console.error("Step 2 Groq test failed:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Connect DB & auto-seed if empty
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/startup_intelligence';

mongoose.connect(mongoUri)
  .then(async () => {
    console.log('MongoDB connected successfully to:', mongoUri);
    
    // Auto-seed if zero opportunities exist
    const count = await FundingOpportunity.countDocuments();
    if (count === 0) {
      console.log('Funding opportunities empty. Seeding initial data...');
      await seedOpportunities();
    }

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    // Start server anyway for API/mock resiliency
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT} (DB Connection Warning)`);
    });
  });
