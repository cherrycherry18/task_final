const footerModel = require('../models/footerModel');

const getFooterLinks = async (req, res) => {
  try {
    const links = await footerModel.getFooterLinks();
    res.json(links);
  } catch (error) {
    console.error('Error fetching footer links:', error);
    res.status(500).json({ message: 'Error fetching footer links' });
  }
};

module.exports = {
  getFooterLinks
};