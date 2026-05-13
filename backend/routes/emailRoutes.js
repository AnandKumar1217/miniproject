const express = require('express');
const { analyzeEmail, getHistory, getStats } = require('../controllers/emailController');

const router = express.Router();

router.post('/analyze-email', analyzeEmail);
router.get('/history', getHistory);
router.get('/stats', getStats);

module.exports = router;
