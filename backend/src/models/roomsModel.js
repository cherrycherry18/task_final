const db = require('../config/db');

const getRooms = async () => {
  const [rows] = await db.execute('SELECT * FROM rooms');
  return rows;
};

module.exports = {
  getRooms
};