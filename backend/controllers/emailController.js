const EmailAnalysis = require('../models/EmailAnalysis');
const { analyzeEmailText } = require('../utils/phishingModel');

function sanitizeEmailText(rawText) {
  return String(rawText || '').trim();
}

exports.analyzeEmail = async (req, res) => {
  try {
    const emailText = sanitizeEmailText(req.body.emailText);

    if (!emailText) {
      return res.status(400).json({ error: 'Email text is required.' });
    }

    const analysis = await analyzeEmailText(emailText);

    const record = new EmailAnalysis({
      emailText,
      prediction: analysis.prediction,
      confidence: analysis.confidence,
      explanation: analysis.explanation,
      riskScore: analysis.riskScore,
      highlights: analysis.highlights,
    });

    await record.save();

    return res.status(201).json({
      prediction: analysis.prediction,
      confidence: analysis.confidence,
      explanation: analysis.explanation,
      riskScore: analysis.riskScore,
      highlights: analysis.highlights,
      createdAt: record.createdAt,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Failed to analyze email.' });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const items = await EmailAnalysis.find().sort({ createdAt: -1 }).lean();
    return res.json(items);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Failed to load history.' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const total = await EmailAnalysis.countDocuments();
    const phishingCount = await EmailAnalysis.countDocuments({ prediction: 'phishing' });
    const safeCount = await EmailAnalysis.countDocuments({ prediction: 'safe' });

    const recent = await EmailAnalysis.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          averageRisk: { $avg: '$riskScore' },
          phishingCount: {
            $sum: {
              $cond: [{ $eq: ['$prediction', 'phishing'] }, 1, 0],
            },
          },
          safeCount: {
            $sum: {
              $cond: [{ $eq: ['$prediction', 'safe'] }, 1, 0],
            },
          },
          total: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 14 },
    ]);

    return res.json({ total, phishingCount, safeCount, trend: recent });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Failed to load stats.' });
  }
};
