const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set view engine (if you want to use templates later)
app.set('view engine', 'html');

// Home route - Dashboard page
app.get('/home', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Team Dashboard - Welcome</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    padding: 20px;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 15px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                    overflow: hidden;
                }
                .header {
                    background: #2c3e50;
                    color: white;
                    padding: 30px;
                    text-align: center;
                }
                .header h1 {
                    font-size: 2.5em;
                    margin-bottom: 10px;
                }
                .navbar {
                    background: #34495e;
                    padding: 15px 0;
                    text-align: center;
                }
                .navbar a {
                    color: white;
                    text-decoration: none;
                    padding: 10px 20px;
                    margin: 0 10px;
                    border-radius: 5px;
                    transition: background 0.3s;
                }
                .navbar a:hover {
                    background: #667eea;
                }
                .content {
                    padding: 40px;
                }
                .welcome-section {
                    text-align: center;
                    margin-bottom: 40px;
                }
                .welcome-section p {
                    font-size: 1.2em;
                    color: #666;
                    line-height: 1.6;
                    margin: 15px 0;
                }
                .features {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin: 30px 0;
                }
                .feature-card {
                    background: #f8f9fa;
                    padding: 25px;
                    border-radius: 10px;
                    border-left: 4px solid #667eea;
                    transition: transform 0.3s, box-shadow 0.3s;
                }
                .feature-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                }
                .feature-card h3 {
                    color: #2c3e50;
                    margin-bottom: 10px;
                    font-size: 1.3em;
                }
                .feature-card p {
                    color: #666;
                    line-height: 1.5;
                }
                .server-info {
                    background: #e8f4fd;
                    padding: 20px;
                    border-radius: 8px;
                    border-left: 4px solid #3498db;
                    margin-top: 30px;
                }
                .server-info h3 {
                    color: #2c3e50;
                    margin-bottom: 10px;
                }
                .server-info p {
                    color: #555;
                    margin: 5px 0;
                }
                .footer {
                    text-align: center;
                    padding: 20px;
                    background: #ecf0f1;
                    color: #7f8c8d;
                    font-style: italic;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎉 Welcome to Our Team!</h1>
                    <p>Your central dashboard for everything you need</p>
                </div>
                
                <nav class="navbar">
                    <a href="/home">🏠 Home</a>
                    <a href="/about">👥 About</a>
                    <a href="/projects">📁 Projects</a>
                    <a href="/contact">📞 Contact</a>
                </nav>
                
                <div class="content">
                    <div class="welcome-section">
                        <p>Hello and welcome to our development team! This is your central dashboard where you can access all the tools and resources you need to get started.</p>
                        <p>We're excited to have you on board and look forward to building amazing projects together! 🚀</p>
                    </div>
                    
                    <div class="features">
                        <div class="feature-card">
                            <h3>🛠️ Development Tools</h3>
                            <p>Access to our development environment, code repositories, and deployment tools for seamless development.</p>
                        </div>
                        <div class="feature-card">
                            <h3>📚 Documentation</h3>
                            <p>Complete guides, API documentation, and coding standards for all our projects and workflows.</p>
                        </div>
                        <div class="feature-card">
                            <h3>🤝 Team Resources</h3>
                            <p>Team contacts, meeting schedules, and collaboration tools to stay connected with everyone.</p>
                        </div>
                        <div class="feature-card">
                            <h3>📊 Project Status</h3>
                            <p>Real-time updates on current projects, deadlines, and milestone tracking across all initiatives.</p>
                        </div>
                    </div>
                    
                    <div class="server-info">
                        <h3>📋 Server Information</h3>
                        <p><strong>Dashboard loaded at:</strong> ${new Date().toLocaleString()}</p>
                        <p><strong>Server running on port:</strong> ${PORT}</p>
                        <p><strong>Environment:</strong> Development</p>
                    </div>
                </div>
                
                <div class="footer">
                    Express.js Team Onboarding Dashboard - Ready for your next big project! ✨
                </div>
            </div>
        </body>
        </html>
    `);
});

// Additional routes for navigation (placeholder pages)
app.get('/about', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>About Our Team</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    padding: 20px;
                    margin: 0;
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 15px;
                    padding: 40px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }
                h1 {
                    color: #2c3e50;
                    text-align: center;
                    margin-bottom: 30px;
                }
                p {
                    color: #666;
                    font-size: 1.1em;
                    line-height: 1.6;
                    margin: 20px 0;
                }
                .back-btn {
                    display: inline-block;
                    background: #3498db;
                    color: white;
                    padding: 12px 24px;
                    text-decoration: none;
                    border-radius: 5px;
                    margin-top: 20px;
                    transition: background 0.3s;
                }
                .back-btn:hover {
                    background: #2980b9;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>👥 About Our Team</h1>
                <p>We are a passionate development team dedicated to creating innovative web applications and solutions.</p>
                <p>Our expertise spans across modern web technologies, and we're committed to delivering high-quality projects that make a difference.</p>
                <p>Join us in building the future of web development! 🚀</p>
                <a href="/home" class="back-btn">← Back to Home</a>
            </div>
        </body>
        </html>
    `);
});

app.get('/projects', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Our Projects</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    padding: 20px;
                    margin: 0;
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 15px;
                    padding: 40px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }
                h1 {
                    color: #2c3e50;
                    text-align: center;
                    margin-bottom: 30px;
                }
                .project {
                    background: #f8f9fa;
                    padding: 20px;
                    margin: 15px 0;
                    border-radius: 8px;
                    border-left: 4px solid #3498db;
                }
                .project h3 {
                    color: #2c3e50;
                    margin-bottom: 10px;
                }
                .project p {
                    color: #666;
                    margin: 0;
                }
                .back-btn {
                    display: inline-block;
                    background: #3498db;
                    color: white;
                    padding: 12px 24px;
                    text-decoration: none;
                    border-radius: 5px;
                    margin-top: 20px;
                    transition: background 0.3s;
                }
                .back-btn:hover {
                    background: #2980b9;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>📁 Our Current Projects</h1>
                <div class="project">
                    <h3>🌐 E-Commerce Platform</h3>
                    <p>Building a modern online shopping experience with React and Node.js</p>
                </div>
                <div class="project">
                    <h3>📱 Mobile App API</h3>
                    <p>Developing RESTful APIs for our cross-platform mobile application</p>
                </div>
                <div class="project">
                    <h3>🔧 Internal Dashboard</h3>
                    <p>Creating an analytics dashboard for team productivity tracking</p>
                </div>
                <a href="/home" class="back-btn">← Back to Home</a>
            </div>
        </body>
        </html>
    `);
});

app.get('/contact', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Contact Information</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    padding: 20px;
                    margin: 0;
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 15px;
                    padding: 40px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }
                h1 {
                    color: #2c3e50;
                    text-align: center;
                    margin-bottom: 30px;
                }
                .contact-info {
                    background: #f8f9fa;
                    padding: 25px;
                    border-radius: 10px;
                    border-left: 4px solid #3498db;
                    margin: 20px 0;
                }
                .contact-info p {
                    color: #555;
                    font-size: 1.1em;
                    margin: 15px 0;
                }
                .contact-info strong {
                    color: #2c3e50;
                }
                .back-btn {
                    display: inline-block;
                    background: #3498db;
                    color: white;
                    padding: 12px 24px;
                    text-decoration: none;
                    border-radius: 5px;
                    margin-top: 20px;
                    transition: background 0.3s;
                }
                .back-btn:hover {
                    background: #2980b9;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>📞 Contact Information</h1>
                <div class="contact-info">
                    <p><strong>📧 Email:</strong> team@devcompany.com</p>
                    <p><strong>📱 Phone:</strong> +1 (555) 123-4567</p>
                    <p><strong>🏢 Office:</strong> 123 Tech Street, Development City, DC 12345</p>
                    <p><strong>⏰ Business Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM</p>
                </div>
                <p>Feel free to reach out to us for any questions or collaboration opportunities!</p>
                <a href="/home" class="back-btn">← Back to Home</a>
            </div>
        </body>
        </html>
    `);
});

// Root route redirects to home
app.get('/', (req, res) => {
    res.redirect('/home');
});

// 404 handler
app.use((req, res) => {
    res.status(404).send(`
        <html>
        <head><title>Page Not Found</title></head>
        <body>
            <h1>404 - Page Not Found</h1>
            <p>Sorry, this page does not exist.</p>
            <a href="/home">Go to Home</a>
        </body>
        </html>
    `);
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).send(`
        <html>
        <head><title>Server Error</title></head>
        <body>
            <h1>500 - Server Error</h1>
            <p>Something went wrong.</p>
            <a href="/home">Go to Home</a>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Team Onboarding Template Server running at http://localhost:${PORT}`);
    console.log(`📋 Visit http://localhost:${PORT}/home to see the dashboard`);
    console.log(`⏰ Server started at: ${new Date().toLocaleString()}`);
});

module.exports = app;