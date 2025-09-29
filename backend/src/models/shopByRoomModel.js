const db = require('../config/database');

/**
 * Get all shop by room categories from database
 */
const getAllRooms = async () => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        id,
        name,
        description,
        image_path,
        created_at
      FROM shop_by_room 
      ORDER BY id ASC
    `);
    return rows;
  } catch (error) {
    console.error('Database error in getAllRooms:', error);
    throw error;
  }
};

module.exports = {
  getAllRooms
};

