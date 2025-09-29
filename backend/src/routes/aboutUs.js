const express = require('express');
const router = express.Router();
const aboutUsController = require('../controllers/aboutUsController');

// GET /api/about-us
router.get('/', aboutUsController.getAboutUs);

module.exports = router;
