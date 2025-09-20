/**
 * Product Model
 * Defines the structure for product data
 */

class Product {
  /**
   * Create a new product
   * @param {Object} productData - The product data
   * @param {number} [productData.id] - Product ID (auto-generated if not provided)
   * @param {string} productData.name - Product name (required)
   * @param {string} [productData.description=''] - Product description
   * @param {number} productData.price - Product price (required)
   * @param {string} [productData.category='Uncategorized'] - Product category
   * @param {boolean} [productData.inStock=true] - Whether product is in stock
   */
  constructor(productData) {
    this.id = productData.id || Date.now(); // Use timestamp as unique ID if not provided
    this.name = productData.name;
    this.description = productData.description || '';
    this.price = parseFloat(productData.price);
    this.category = productData.category || 'Uncategorized';
    this.inStock = productData.inStock === undefined ? true : productData.inStock;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  /**
   * Validate product data
   * @returns {boolean} - Whether the product data is valid
   */
  isValid() {
    return Boolean(this.name && this.price !== undefined && !isNaN(this.price));
  }

  /**
   * Update product data
   * @param {Object} newData - The new product data
   */
  update(newData) {
    // Update only provided fields
    if (newData.name) this.name = newData.name;
    if (newData.description !== undefined) this.description = newData.description;
    if (newData.price !== undefined) this.price = parseFloat(newData.price);
    if (newData.category) this.category = newData.category;
    if (newData.inStock !== undefined) this.inStock = newData.inStock;
    
    // Update the 'updatedAt' timestamp
    this.updatedAt = new Date();
  }

  /**
   * Convert product to plain object
   * @returns {Object} - Plain JavaScript object representation of the product
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      price: this.price,
      category: this.category,
      inStock: this.inStock,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

// In-memory database for demonstration purposes
class ProductDB {
  constructor() {
    this.products = [
      new Product({
        id: 1,
        name: 'Smartphone X',
        description: 'Latest smartphone with advanced features',
        price: 999.99,
        category: 'Electronics',
        inStock: true
      }),
      new Product({
        id: 2,
        name: 'Designer Jeans',
        description: 'High-quality denim jeans',
        price: 79.99,
        category: 'Clothing',
        inStock: true
      }),
      new Product({
        id: 3,
        name: 'Wireless Headphones',
        description: 'Noise cancelling wireless headphones',
        price: 199.99,
        category: 'Electronics',
        inStock: false
      })
    ];
  }

  /**
   * Get all products
   * @returns {Array} - Array of products
   */
  getAll() {
    return this.products.map(p => p.toJSON());
  }

  /**
   * Get product by ID
   * @param {number} id - Product ID
   * @returns {Object|null} - Product object or null if not found
   */
  getById(id) {
    const product = this.products.find(p => p.id === id);
    return product ? product.toJSON() : null;
  }

  /**
   * Create a new product
   * @param {Object} productData - Product data
   * @returns {Object} - New product object
   */
  create(productData) {
    const product = new Product({
      ...productData,
      id: this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 1
    });
    
    if (!product.isValid()) {
      throw new Error('Invalid product data');
    }
    
    this.products.push(product);
    return product.toJSON();
  }

  /**
   * Update a product
   * @param {number} id - Product ID
   * @param {Object} productData - Updated product data
   * @returns {Object|null} - Updated product object or null if not found
   */
  update(id, productData) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    this.products[index].update(productData);
    return this.products[index].toJSON();
  }

  /**
   * Delete a product
   * @param {number} id - Product ID
   * @returns {boolean} - Whether the product was deleted
   */
  delete(id) {
    const initialLength = this.products.length;
    this.products = this.products.filter(p => p.id !== id);
    return this.products.length < initialLength;
  }

  /**
   * Get products by category
   * @param {string} category - Product category
   * @returns {Array} - Array of products in the category
   */
  getByCategory(category) {
    return this.products
      .filter(p => p.category.toLowerCase() === category.toLowerCase())
      .map(p => p.toJSON());
  }
}

// Export both the Product class and ProductDB instance
module.exports = {
  Product,
  productDB: new ProductDB()
};