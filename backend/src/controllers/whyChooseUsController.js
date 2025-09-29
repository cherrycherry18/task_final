const whyChooseUsModel = require('../models/whyChooseUsModel');

/**
 * Get all why choose us features
 * GET /api/why-choose-us
 */
const getAllFeatures = async (req, res) => {
  try {
    const features = await whyChooseUsModel.getAllFeatures();
    res.json({
      success: true,
      data: features,
      count: features.length
    });
  } catch (error) {
    console.error('Error fetching why choose us features:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching why choose us features',
      error: error.message
    });
  }
};

module.exports = {
  getAllFeatures
};