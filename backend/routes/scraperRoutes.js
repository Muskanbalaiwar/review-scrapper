const express = require('express');
const router = express.Router();
const scraperController = require('../controller/scraperController');

router.post('/', scraperController.scrapeReviews);

module.exports = router;
