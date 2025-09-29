const db = require('../config/db');

const getFooterLinks = async () => {
  const [rows] = await db.execute('SELECT * FROM footer_links');
  return rows;
};

module.exports = {
  getFooterLinks
};