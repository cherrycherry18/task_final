const aboutUsModel = require('../models/aboutUsModel');

const getAboutUs = async (req, res) => {
  try {
    const aboutUs = await aboutUsModel.getAboutUs();
    res.json(aboutUs);
  } catch (error) {
    console.error('Error fetching about us:', error);
    res.status(500).json({ error: 'Failed to fetch about us data' });
  }
};

module.exports = {
  getAboutUs
};
