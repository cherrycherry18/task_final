const db = require('../config/database');

/**
 * Get all categories from database
 */
const getAllCategories = async () => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        id,
        name,
        tagline,
        image_path,
        created_at
      FROM categories 
      ORDER BY id ASC
    `);
    return rows;
  } catch (error) {
    console.error('Database error in getAllCategories:', error);
    throw error;
  }
};

module.exports = {
  getAllCategories
};