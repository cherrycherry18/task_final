const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static assets
app.use('/assets', express.static(path.join(__dirname, '..', '..', 'assets')));

// Import routes
const newCollectionsRoutes = require('./routes/newCollections');
const whyChooseUsRoutes = require('./routes/whyChooseUs');
const shopByRoomRoutes = require('./routes/shopByRoom');
const categoriesRoutes = require('./routes/categories');
const reviewsRoutes = require('./routes/reviews');
const aboutUsRoutes = require('./routes/aboutUs');
const exploreMoreRoutes = require('./routes/exploreMore');

// Use routes
app.use('/api/new-collections', newCollectionsRoutes);
app.use('/api/why-choose-us', whyChooseUsRoutes);
app.use('/api/shop-by-room', shopByRoomRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/about-us', aboutUsRoutes);
app.use('/api/explore-more', exploreMoreRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Furniture Store API is running!',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Assets served at http://localhost:${PORT}/assets`);
});