const express = require('express');
const router = express.Router();
const exploreMoreController = require('../controllers/exploreMoreController');

// GET /api/explore-more
router.get('/', exploreMoreController.getExploreMore);

module.exports = router;
