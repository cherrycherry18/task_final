const heroModel = require('../models/heroModel');

const getHero = async (req, res) => {
  try {
    const hero = await heroModel.getHero();
    res.json(hero);
  } catch (error) {
    console.error('Error fetching hero data:', error);
    res.status(500).json({ message: 'Error fetching hero data' });
  }
};

module.exports = {
  getHero
};