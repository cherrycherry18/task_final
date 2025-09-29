const express = require('express');
const router = express.Router();
const whyChooseUsController = require('../controllers/whyChooseUsController');

// GET /api/why-choose-us
router.get('/', whyChooseUsController.getAllFeatures);

module.exports = router;