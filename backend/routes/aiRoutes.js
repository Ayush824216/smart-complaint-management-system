const express = require('express');

const { analyzeComplaint } = require('../controllers/aiController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();


// AI Complaint Analyzer
router.post('/analyze', protect, analyzeComplaint);


module.exports = router;