const db = require('../config/database');

/**
 * Get all customer reviews from database
 */
const getAllReviews = async () => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        id,
        name,
        rating,
        feedback,
        avatar_path,
        created_at
      FROM customer_reviews 
      ORDER BY created_at DESC
    `);
    return rows;
  } catch (error) {
    console.error('Database error in getAllReviews:', error);
    throw error;
  }
};

module.exports = {
  getAllReviews
};