const newCollectionsModel = require('../models/newCollectionsModel');

/**
 * Get all new collections
 * GET /api/new-collections
 */
const getAllCollections = async (req, res) => {
  try {
    const collections = await newCollectionsModel.getAllCollections();
    res.json({
      success: true,
      data: collections,
      count: collections.length
    });
  } catch (error) {
    console.error('Error fetching new collections:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching new collections',
      error: error.message
    });
  }
};

module.exports = {
  getAllCollections
};