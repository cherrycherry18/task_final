const db = require('../config/database');

const getAboutUs = async () => {
  const query = 'SELECT * FROM about_us ORDER BY created_at DESC';
  const [rows] = await db.execute(query);
  return rows;
};

module.exports = {
  getAboutUs
};
