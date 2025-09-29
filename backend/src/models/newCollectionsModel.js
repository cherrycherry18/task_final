const db = require('../config/database');

/**
 * Get all new collections from database
 */
const getAllCollections = async () => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        id,
        name,
        price,
        discount,
        shipping_time,
        image_path,
        created_at
      FROM new_collections 
      ORDER BY created_at DESC
    `);
    return rows;
  } catch (error) {
    console.error('Database error in getAllCollections:', error);
    throw error;
  }
};

module.exports = {
  getAllCollections
};