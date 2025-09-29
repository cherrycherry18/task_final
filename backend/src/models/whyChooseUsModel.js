const db = require('../config/database');

/**
 * Get all why choose us features from database
 */
const getAllFeatures = async () => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        id,
        title,
        description,
        image_path,
        created_at
      FROM why_choose_us 
      ORDER BY id ASC
    `);
    return rows;
  } catch (error) {
    console.error('Database error in getAllFeatures:', error);
    throw error;
  }
};

module.exports = {
  getAllFeatures
};