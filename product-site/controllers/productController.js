/**
 * Product Controller
 * Handles business logic for product-related operations
 */

// Import the Product model
const { productDB } = require('../models/Product');

/**
 * Get all products
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getAllProducts = (req, res) => {
  try {
    const products = productDB.getAll();
    
    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * Get single product by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getProductById = (req, res) => {
  try {
    const product = productDB.getById(parseInt(req.params.id));
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * Create a new product
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.createProduct = (req, res) => {
  try {
    const { name, description, price, category, inStock } = req.body;
    
    // Simple validation
    if (!name || !price) {
      return res.status(400).json({
        success: false,
        error: 'Please provide at least a name and price'
      });
    }
    
    try {
      // Create new product using our model
      const newProduct = productDB.create({
        name,
        description,
        price: parseFloat(price),
        category,
        inStock
      });
      
      res.status(201).json({
        success: true,
        data: newProduct
      });
    } catch (err) {
      return res.status(400).json({
        success: false,
        error: err.message
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * Update a product
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.updateProduct = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updatedProduct = productDB.update(id, req.body);
    
    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: updatedProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * Delete a product
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.deleteProduct = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = productDB.delete(id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

/**
 * Get products by category
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getProductsByCategory = (req, res) => {
  try {
    const { category } = req.params;
    const filteredProducts = products.filter(
      p => p.category.toLowerCase() === category.toLowerCase()
    );
    
    res.status(200).json({
      success: true,
      count: filteredProducts.length,
      data: filteredProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};