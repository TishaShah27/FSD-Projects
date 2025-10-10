const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session configuration
app.use(session({
    secret: 'library-portal-secret-key-2024',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false, // Set to true if using HTTPS
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to check if user is logged in
function requireLogin(req, res, next) {
    if (req.session && req.session.user) {
        next();
    } else {
        res.redirect('/login');
    }
}

// Middleware to check if user is already logged in
function requireLogout(req, res, next) {
    if (req.session && req.session.user) {
        res.redirect('/profile');
    } else {
        next();
    }
}

// Home page - redirect based on login status
app.get('/', (req, res) => {
    if (req.session && req.session.user) {
        res.redirect('/profile');
    } else {
        res.redirect('/login');
    }
});

// Login page
app.get('/login', requireLogout, (req, res) => {
    res.render('login', {
        title: 'Library Portal - Login',
        error: null,
        query: req.query
    });
});

// Handle login
app.post('/login', (req, res) => {
    const { username, email } = req.body;
    
    try {
        // Validate inputs
        if (!username || !email) {
            return res.render('login', {
                title: 'Library Portal - Login',
                error: 'Please enter both username and email',
                query: req.query
            });
        }
        
        if (username.trim().length < 2) {
            return res.render('login', {
                title: 'Library Portal - Login',
                error: 'Username must be at least 2 characters long',
                query: req.query
            });
        }
        
        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.render('login', {
                title: 'Library Portal - Login',
                error: 'Please enter a valid email address',
                query: req.query
            });
        }
        
        // Create session
        req.session.user = {
            username: username.trim(),
            email: email.trim(),
            loginTime: new Date(),
            sessionId: req.sessionID
        };
        
        console.log(`User logged in: ${username} (${email}) at ${new Date().toLocaleString()}`);
        res.redirect('/profile');
        
    } catch (error) {
        console.error('Login error:', error);
        res.render('login', {
            title: 'Library Portal - Login',
            error: 'An error occurred during login. Please try again.'
        });
    }
});

// Profile page (protected)
app.get('/profile', requireLogin, (req, res) => {
    const user = req.session.user;
    const currentTime = new Date();
    const loginTime = new Date(user.loginTime);
    const sessionDuration = Math.floor((currentTime - loginTime) / 1000 / 60); // in minutes
    
    res.render('profile', {
        title: 'Library Portal - Profile',
        user: user,
        sessionDuration: sessionDuration,
        currentTime: currentTime.toLocaleString(),
        loginTime: loginTime.toLocaleString()
    });
});

// Library dashboard (protected)
app.get('/dashboard', requireLogin, (req, res) => {
    const user = req.session.user;
    
    res.render('dashboard', {
        title: 'Library Portal - Dashboard',
        user: user
    });
});

// Logout
app.post('/logout', (req, res) => {
    const username = req.session.user ? req.session.user.username : 'Unknown user';
    
    req.session.destroy((err) => {
        if (err) {
            console.error('Error destroying session:', err);
            return res.status(500).send('Error logging out');
        }
        
        console.log(`User logged out: ${username} at ${new Date().toLocaleString()}`);
        res.redirect('/login?message=logged_out');
    });
});

// API endpoint to get session info
app.get('/api/session', requireLogin, (req, res) => {
    const user = req.session.user;
    const currentTime = new Date();
    const loginTime = new Date(user.loginTime);
    const sessionDuration = Math.floor((currentTime - loginTime) / 1000 / 60);
    
    res.json({
        user: {
            username: user.username,
            email: user.email,
            loginTime: loginTime.toISOString(),
            sessionDuration: sessionDuration,
            sessionId: user.sessionId
        },
        currentTime: currentTime.toISOString()
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Page Not Found',
        error: 'The page you are looking for does not exist.',
        statusCode: 404
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).render('error', {
        title: 'Server Error',
        error: 'An internal server error occurred.',
        statusCode: 500
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`📚 Library Portal running at http://localhost:${PORT}`);
    console.log(`🔐 Session management enabled`);
    console.log(`⏰ Server started at: ${new Date().toLocaleString()}`);
});

module.exports = app;