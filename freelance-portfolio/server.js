const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const { body, validationResult } = require('express-validator');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Email configuration (using Gmail as example)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com', // Replace with your email
        pass: process.env.EMAIL_PASS || 'your-app-password'      // Replace with your app password
    }
});

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Freelance Portfolio - Tisha Shah',
        message: null,
        error: null
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', {
        title: 'Contact Me - Freelance Portfolio',
        message: null,
        error: null,
        formData: {}
    });
});

// Contact form submission with validation
app.post('/contact', [
    body('name')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Name must be between 2 and 50 characters')
        .matches(/^[a-zA-Z\s]+$/)
        .withMessage('Name should only contain letters and spaces'),
    
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please enter a valid email address'),
    
    body('subject')
        .trim()
        .isLength({ min: 5, max: 100 })
        .withMessage('Subject must be between 5 and 100 characters'),
    
    body('message')
        .trim()
        .isLength({ min: 10, max: 1000 })
        .withMessage('Message must be between 10 and 1000 characters')
], async (req, res) => {
    const errors = validationResult(req);
    const { name, email, subject, message } = req.body;
    
    if (!errors.isEmpty()) {
        return res.render('contact', {
            title: 'Contact Me - Freelance Portfolio',
            message: null,
            error: 'Please fix the following errors: ' + errors.array().map(err => err.msg).join(', '),
            formData: { name, email, subject, message }
        });
    }

    // Email options
    const mailOptions = {
        from: `"${name}" <${email}>`,
        to: process.env.RECIPIENT_EMAIL || 'tisha.portfolio@gmail.com', // Replace with your email
        subject: `Portfolio Contact: ${subject}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
                <h2 style="color: #333; text-align: center; border-bottom: 2px solid #4CAF50; padding-bottom: 10px;">
                    🌟 New Portfolio Contact Message 🌟
                </h2>
                
                <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #4CAF50; margin-top: 0;">Contact Details:</h3>
                    <p><strong>👤 Name:</strong> ${name}</p>
                    <p><strong>📧 Email:</strong> <a href="mailto:${email}" style="color: #4CAF50;">${email}</a></p>
                    <p><strong>📋 Subject:</strong> ${subject}</p>
                </div>
                
                <div style="background: #fff; padding: 20px; border-left: 4px solid #4CAF50; margin: 20px 0;">
                    <h3 style="color: #333; margin-top: 0;">💬 Message:</h3>
                    <p style="line-height: 1.6; color: #555;">${message.replace(/\n/g, '<br>')}</p>
                </div>
                
                <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                    <p style="color: #888; font-size: 12px;">
                        📅 Sent on: ${new Date().toLocaleString()}<br>
                        🌐 From: Freelance Portfolio Website
                    </p>
                </div>
            </div>
        `,
        replyTo: email
    };

    try {
        // Send email
        await transporter.sendMail(mailOptions);
        
        res.render('contact', {
            title: 'Contact Me - Freelance Portfolio',
            message: '✅ Thank you for your message! I\'ll get back to you within 24 hours.',
            error: null,
            formData: {}
        });
        
        console.log(`📧 Email sent successfully from ${name} (${email})`);
        
    } catch (error) {
        console.error('❌ Email sending failed:', error);
        
        res.render('contact', {
            title: 'Contact Me - Freelance Portfolio',
            message: null,
            error: '❌ Sorry, there was an error sending your message. Please try again or contact me directly.',
            formData: { name, email, subject, message }
        });
    }
});

// About page
app.get('/about', (req, res) => {
    res.render('about', {
        title: 'About Me - Freelance Portfolio'
    });
});

// Portfolio page
app.get('/portfolio', (req, res) => {
    res.render('portfolio', {
        title: 'My Work - Freelance Portfolio'
    });
});

// Services page
app.get('/services', (req, res) => {
    res.render('services', {
        title: 'Services - Freelance Portfolio'
    });
});

// 404 error handler
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Page Not Found',
        error: {
            status: 404,
            message: 'The page you are looking for does not exist.'
        }
    });
});

// General error handler
app.use((err, req, res, next) => {
    console.error('❌ Server Error:', err);
    res.status(500).render('error', {
        title: 'Server Error',
        error: {
            status: 500,
            message: 'Something went wrong on our end.'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log('🌟 Freelance Portfolio Server Started! 🌟');
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📧 Email service configured`);
    console.log(`⏰ Server started at: ${new Date().toLocaleString()}`);
    console.log('📁 Available routes:');
    console.log('   🏠 Home: http://localhost:' + PORT);
    console.log('   📞 Contact: http://localhost:' + PORT + '/contact');
    console.log('   👤 About: http://localhost:' + PORT + '/about');
    console.log('   💼 Portfolio: http://localhost:' + PORT + '/portfolio');
    console.log('   🛠️  Services: http://localhost:' + PORT + '/services');
});