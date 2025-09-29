const express = require('express');
const router = express.Router();
const newCollectionsController = require('../controllers/newCollectionsController');

// GET /api/new-collections
router.get('/', newCollectionsController.getAllCollections);

module.exports = router;