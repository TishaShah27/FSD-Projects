/**
 * Main server file for the product site
 * This is a basic Express.js server that can be expanded for future features
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Import routes
const productRoutes = require('./routes/products');

// Middleware for parsing request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
/**
 * Home route
 * Displays a welcome message when users visit the site
 */
app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to Product API</h1>
    <p>Use the following endpoints:</p>
    <ul>
      <li>GET /api/products - Get all products</li>
      <li>GET /api/products/:id - Get a specific product</li>
      <li>POST /api/products - Create a new product</li>
      <li>PUT /api/products/:id - Update a product</li>
      <li>DELETE /api/products/:id - Delete a product</li>
      <li>GET /api/products/category/:category - Get products by category</li>
    </ul>
  `);
});

// API Routes
app.use('/api/products', productRoutes);

// Serve static files from the public directory
app.use(express.static('public'));

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Server Error'
  });
});

// Handle 404 - Route not found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API is available at http://localhost:${PORT}/api/products`);
});

module.exports = app; // Export for testing