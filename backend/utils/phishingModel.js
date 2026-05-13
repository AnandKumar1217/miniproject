const { Configuration, OpenAIApi } = require('openai');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const openaiKey = process.env.OPENAI_API_KEY;
const openai = openaiKey
  ? new OpenAIApi(new Configuration({ apiKey: openaiKey }))
  : null;

const suspiciousPatterns = [
  { phrase: 'urgent', weight: 14 },
  { phrase: 'immediately', weight: 12 },
  { phrase: 'verify your account', weight: 18 },
  { phrase: 'payment information', weight: 16 },
  { phrase: 'password', weight: 15 },
  { phrase: 'otp', weight: 16 },
  { phrase: 'one-time password', weight: 16 },
  { phrase: 'click here', weight: 14 },
  { phrase: 'link below', weight: 12 },
  { phrase: 'account suspended', weight: 18 },
  { phrase: 'login to your', weight: 14 },
  { phrase: 'security alert', weight: 12 },
  { phrase: 'confirm your identity', weight: 16 },
  { phrase: 'update your information', weight: 16 },
];

const suspiciousDomains = /https?:\/\/(?:www\.)?(?:verify|account|secure|update|login|confirm|paypal|amazon|apple|banking)\.[^\s/]+/gi;

function createExplanation(matched, score, prediction) {
  const patternList = matched.length > 0 ? matched.join(', ') : 'email content patterns';
  return `The message is flagged as ${prediction} based on suspicious phrasing, urgent action requests, and link indicators such as ${patternList}. The model detected phishing signals and assigned a risk score of ${score}%.`;
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

async function analyzeWithOpenAI(text) {
  const prompt = `You are a cybersecurity assistant. Classify the following email text as phishing or safe. Provide JSON output with keys: prediction, confidence, explanation, riskScore, highlights.

Email:
"""
${text}
"""

Respond with valid JSON only.`;

  const response = await openai.createChatCompletion({
    model: 'gpt-4.1-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 250,
    temperature: 0.2,
  });

  const raw = response.data.choices?.[0]?.message?.content || '';
  try {
    const parsed = JSON.parse(raw);
    return {
      prediction: parsed.prediction === 'phishing' ? 'phishing' : 'safe',
      confidence: clamp(Number(parsed.confidence) || 75),
      explanation: String(parsed.explanation || 'The email was evaluated by the AI engine.'),
      riskScore: clamp(Number(parsed.riskScore) || 50),
      highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
    };
  } catch (error) {
    return null;
  }
}

function analyzeHeuristic(text) {
  const email = text.toLowerCase();
  const matched = new Set();
  let score = 0;

  suspiciousPatterns.forEach((pattern) => {
    if (email.includes(pattern.phrase)) {
      score += pattern.weight;
      matched.add(pattern.phrase);
    }
  });

  const domainMatches = email.match(suspiciousDomains) || [];
  if (domainMatches.length) {
    score += 14 * domainMatches.length;
    domainMatches.forEach((match) => matched.add(match));
  }

  if (email.includes('dear customer') || email.includes('sir/madam')) {
    score += 8;
    matched.add('generic greeting');
  }

  if (/\$\d{1,3}(?:,\d{3})*(?:\.\d{2})?/.test(email)) {
    score += 6;
    matched.add('money amount');
  }

  const base = clamp(score);
  const riskScore = clamp(Math.round(base + (email.length < 100 ? 5 : 0)));
  const prediction = riskScore >= 45 ? 'phishing' : 'safe';
  const confidence = prediction === 'phishing' ? clamp(60 + riskScore * 0.3) : clamp(80 - riskScore * 0.4);
  const explanation = createExplanation([...matched].slice(0, 5), riskScore, prediction);

  return {
    prediction,
    confidence: Math.round(confidence),
    explanation,
    riskScore,
    highlights: [...matched].slice(0, 8),
  };
}

async function analyzeEmailText(text) {
  if (openai) {
    try {
      const result = await analyzeWithOpenAI(text);
      if (result) {
        return result;
      }
    } catch (error) {
      console.warn('OpenAI analysis failed, falling back to heuristic:', error.message);
    }
  }

  return analyzeHeuristic(text);
}

module.exports = { analyzeEmailText };
