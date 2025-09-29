const db = require('../config/database');

const getExploreMore = async () => {
  const query = 'SELECT * FROM explore_more ORDER BY created_at DESC';
  const [rows] = await db.execute(query);
  return rows;
};

module.exports = {
  getExploreMore
};
