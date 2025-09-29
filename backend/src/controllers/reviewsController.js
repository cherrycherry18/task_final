const reviewsModel = require('../models/reviewsModel');

/**
 * Get all customer reviews
 * GET /api/reviews
 */
const getAllReviews = async (req, res) => {
  try {
    const reviews = await reviewsModel.getAllReviews();
    res.json({
      success: true,
      data: reviews,
      count: reviews.length
    });
  } catch (error) {
    console.error('Error fetching customer reviews:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching customer reviews',
      error: error.message
    });
  }
};

module.exports = {
  getAllReviews
};