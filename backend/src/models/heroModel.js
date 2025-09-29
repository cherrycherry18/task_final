const db = require('../config/db');

const getHero = async () => {
  const [rows] = await db.execute('SELECT * FROM hero LIMIT 1');
  return rows[0] || null;
};

module.exports = {
  getHero
};