const express = require('express');
const router = express.Router();
const { handleVisitShortUrl,handleAnlyticsShortUrl } = require('../controllers/handleVisitShortUrl');

router.get('/:shortId', handleVisitShortUrl);
router.get('/analytics/:shortId', handleAnlyticsShortUrl);

module.exports = router;