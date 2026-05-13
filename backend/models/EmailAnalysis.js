const mongoose = require('mongoose');

const EmailAnalysisSchema = new mongoose.Schema({
  emailText: { type: String, required: true, trim: true },
  prediction: { type: String, required: true, enum: ['phishing', 'safe'] },
  confidence: { type: Number, required: true, min: 0, max: 100 },
  explanation: { type: String, required: true },
  riskScore: { type: Number, required: true, min: 0, max: 100 },
  highlights: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('EmailAnalysis', EmailAnalysisSchema);
