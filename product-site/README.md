# Product Site - Express.js Server

A basic Express.js server for a small product site.

## Project Structure

```
product-site/
├── controllers/     # Controller functions (future expansion)
├── models/          # Data models (future expansion)
├── public/          # Static files
│   ├── index.html   # Example static page
│   ├── styles.css   # CSS styles
│   └── script.js    # Client-side JavaScript
├── routes/          # Route definitions
│   └── products.js  # Product routes example
├── server.js        # Main server file
├── package.json     # Project configuration
└── README.md        # This file
```

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the server:
   ```
   npm start
   ```

   For development with auto-restart:
   ```
   npm run dev
   ```

3. Access the server at http://localhost:3000

## Features

- Basic Express.js server configuration
- Home route that displays "Welcome to our site"
- Structured for easy expansion
- Static file serving
- Example of route organization

## Future Enhancements

- Add database integration
- Implement authentication
- Create API endpoints for products
- Add templating for HTML generation