const express = require('express');
const router = express.Router();
const shopByRoomController = require('../controllers/shopByRoomController');

// GET /api/shop-by-room
router.get('/', shopByRoomController.getAllRooms);

module.exports = router;

