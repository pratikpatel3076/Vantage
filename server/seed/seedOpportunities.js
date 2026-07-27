const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const FundingOpportunity = require('../models/FundingOpportunity');

dotenv.config({ path: path.join(__dirname, '../.env') });
if (!process.env.MONGODB_URI) {
  dotenv.config({ path: path.join(__dirname, '../../.env') });
}

const seedOpportunitiesData = [
  {
    name: "Startup India Seed Fund Scheme (SISFS)",
    type: "Government Scheme",
    sectorFocus: ["All"],
    stageFocus: ["Idea", "Prototype/POC"],
    ticketSizeMinLakhs: 0,
    ticketSizeMaxLakhs: 50,
    region: "Pan-India",
    description: "Financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization through eligible incubators across India."
  },
  {
    name: "Credit Guarantee Scheme for Startups (CGSS)",
    type: "Government Scheme",
    sectorFocus: ["All"],
    stageFocus: ["Early Revenue", "Growth"],
    ticketSizeMinLakhs: 50,
    ticketSizeMaxLakhs: 1000,
    region: "Pan-India",
    description: "Provides credit guarantees to Member Institutions for collateral-free loans extended to DPIIT-recognized startups."
  },
  {
    name: "Startup India Fund of Funds (FFS via SIDBI)",
    type: "Government Scheme",
    sectorFocus: ["All"],
    stageFocus: ["Growth"],
    ticketSizeMinLakhs: 100,
    ticketSizeMaxLakhs: 2000,
    region: "Pan-India",
    description: "Government initiative managed by SIDBI investing in SEBI-registered Alternative Investment Funds (AIFs) to catalyze venture capital for high-growth startups."
  },
  {
    name: "Atal Innovation Mission (AIM)",
    type: "Grant",
    sectorFocus: ["DeepTech", "Consumer", "All"],
    stageFocus: ["Idea", "Prototype/POC"],
    ticketSizeMinLakhs: 10,
    ticketSizeMaxLakhs: 100,
    region: "Pan-India",
    description: "Flagship initiative by NITI Aayog supporting innovation ecosystems, Atal Incubation Centres, and grant-in-aid support for transformative technology solutions."
  },
  {
    name: "NIDHI-PRAYAS (DST)",
    type: "Grant",
    sectorFocus: ["DeepTech", "Hardware", "Agritech", "Healthtech"],
    stageFocus: ["Prototype/POC"],
    ticketSizeMinLakhs: 0,
    ticketSizeMaxLakhs: 10,
    region: "Pan-India",
    description: "Department of Science and Technology grant supporting young innovators to turn their tech ideas into working physical or digital prototypes."
  },
  {
    name: "BIRAC BIG Grant",
    type: "Grant",
    sectorFocus: ["Healthtech", "Biotech", "Agritech", "DeepTech"],
    stageFocus: ["Prototype/POC"],
    ticketSizeMinLakhs: 0,
    ticketSizeMaxLakhs: 50,
    region: "Pan-India",
    description: "Biotechnology Ignition Grant scheme offering up to ₹50 Lakhs for biotech, medtech, and healthtech innovations from ideation to proof-of-concept."
  },
  {
    name: "T-Hub Incubator Program",
    type: "Incubator",
    sectorFocus: ["All", "Fintech", "DeepTech", "SaaS", "Healthtech"],
    stageFocus: ["Idea", "MVP"],
    ticketSizeMinLakhs: 10,
    ticketSizeMaxLakhs: 50,
    region: "Telangana/AP",
    description: "World's largest innovation campus providing structured mentorship, corporate innovation tie-ups, market access, and funding readiness."
  },
  {
    name: "CIIE.CO (IIM Ahmedabad)",
    type: "Accelerator",
    sectorFocus: ["All", "Fintech", "Agritech", "DeepTech", "Climate"],
    stageFocus: ["MVP", "Early Revenue"],
    ticketSizeMinLakhs: 25,
    ticketSizeMaxLakhs: 200,
    region: "Pan-India",
    description: "The Innovation Continuum at IIM Ahmedabad providing seed capital, acceleration, advisory, and ecosystem backing for bold entrepreneurs."
  },
  {
    name: "Indian Angel Network",
    type: "Angel Network",
    sectorFocus: ["All"],
    stageFocus: ["MVP", "Early Revenue"],
    ticketSizeMinLakhs: 25,
    ticketSizeMaxLakhs: 300,
    region: "Pan-India",
    description: "India's pioneer angel network investing early stage equity capital along with active mentoring from successful entrepreneurs."
  },
  {
    name: "LetsVenture",
    type: "Angel Network",
    sectorFocus: ["All"],
    stageFocus: ["MVP", "Early Revenue"],
    ticketSizeMinLakhs: 20,
    ticketSizeMaxLakhs: 500,
    region: "Pan-India",
    description: "Leading private market investment platform enabling accredited angels and family offices to syndicate seed investments into high-growth startups."
  },
  {
    name: "100X.VC",
    type: "VC",
    sectorFocus: ["SaaS", "Consumer", "Fintech", "DeepTech", "Healthtech"],
    stageFocus: ["MVP", "Early Revenue"],
    ticketSizeMinLakhs: 25,
    ticketSizeMaxLakhs: 125,
    region: "Pan-India",
    description: "First VC fund in India to invest in early-stage startups using iSAFE notes, providing founder-friendly capital, class cohort mentorship, and pitch day exposure."
  },
  {
    name: "NASSCOM 10000 Startups",
    type: "Incubator",
    sectorFocus: ["SaaS", "Fintech", "DeepTech", "Edtech", "All"],
    stageFocus: ["Idea", "MVP"],
    ticketSizeMinLakhs: 5,
    ticketSizeMaxLakhs: 50,
    region: "Pan-India",
    description: "NASSCOM flagship incubation and scaling initiative fostering tech entrepreneurship with enterprise co-innovation, cloud credits, and investor roundtables."
  }
];

const seedOpportunities = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/startup_intelligence';
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
      console.log('Connected to MongoDB for seeding opportunities...');
    }

    await FundingOpportunity.deleteMany({});
    const inserted = await FundingOpportunity.insertMany(seedOpportunitiesData);
    console.log(`Successfully seeded ${inserted.length} funding opportunities!`);
    return inserted;
  } catch (error) {
    console.error('Error seeding funding opportunities:', error);
    throw error;
  }
};

if (require.main === module) {
  seedOpportunities().then(() => {
    mongoose.connection.close();
    process.exit(0);
  }).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = { seedOpportunitiesData, seedOpportunities };
