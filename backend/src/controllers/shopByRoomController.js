const shopByRoomModel = require('../models/shopByRoomModel');

/**
 * Get all shop by room categories
 * GET /api/shop-by-room
 */
const getAllRooms = async (req, res) => {
  try {
    const rooms = await shopByRoomModel.getAllRooms();
    res.json({
      success: true,
      data: rooms,
      count: rooms.length
    });
  } catch (error) {
    console.error('Error fetching shop by room categories:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching shop by room categories',
      error: error.message
    });
  }
};

module.exports = {
  getAllRooms
};

