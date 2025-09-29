const exploreMoreModel = require('../models/exploreMoreModel');

const getExploreMore = async (req, res) => {
  try {
    const exploreMore = await exploreMoreModel.getExploreMore();
    res.json(exploreMore);
  } catch (error) {
    console.error('Error fetching explore more:', error);
    res.status(500).json({ error: 'Failed to fetch explore more data' });
  }
};

module.exports = {
  getExploreMore
};
