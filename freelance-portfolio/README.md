# 🌟 Freelance Portfolio Website

A professional portfolio website with contact form functionality using NodeMailer for email sending.

## ✨ Features

- **📧 Contact Form**: Fully functional contact form with email sending
- **✅ Form Validation**: Client-side and server-side validation
- **📱 Responsive Design**: Mobile-friendly responsive layout
- **🎨 Modern UI**: Beautiful gradient design with animations
- **⚡ Fast & Secure**: Built with Express.js and security best practices
- **📊 Real-time Feedback**: Success/error messages and character counters
- **💾 Auto-save**: Form data saved locally to prevent data loss

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Email**: NodeMailer
- **Templating**: EJS
- **Validation**: Express-validator
- **Styling**: Custom CSS with animations
- **Environment**: dotenv for configuration

## 🚀 Quick Start

### Prerequisites
- Node.js installed on your system
- Gmail account (or other email provider)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd freelance-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure email settings**
   - Copy `.env` file and update with your email credentials
   - For Gmail:
     - Enable 2-Factor Authentication
     - Generate App Password: Google Account → Security → App passwords
     - Use the 16-character app password in .env file

4. **Update email configuration in .env**
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-16-character-app-password
   RECIPIENT_EMAIL=your-email@gmail.com
   PORT=3000
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📧 Email Setup Instructions

### For Gmail:
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Navigate to Security → 2-Step Verification (enable if not already)
3. Go to Security → App passwords
4. Select "Mail" and generate password
5. Use the 16-character password in your .env file

### For Other Email Providers:
Update the transporter configuration in `server.js`:

```javascript
const transporter = nodemailer.createTransporter({
    host: 'your-smtp-host.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});
```

## 📁 Project Structure

```
freelance-portfolio/
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env                   # Environment variables
├── README.md             # This file
├── views/                # EJS templates
│   ├── index.ejs         # Homepage
│   ├── contact.ejs       # Contact form
│   └── error.ejs         # Error page
└── public/               # Static files (CSS, JS, images)
```

## 🎯 Available Routes

- **`/`** - Homepage with portfolio overview
- **`/contact`** - Contact form page
- **`/about`** - About page (placeholder)
- **`/portfolio`** - Portfolio showcase (placeholder)
- **`/services`** - Services offered (placeholder)

## 🔧 Customization

### Update Personal Information
1. **Email Recipients**: Change `RECIPIENT_EMAIL` in .env
2. **Personal Details**: Update contact information in `contact.ejs`
3. **Portfolio Content**: Modify `index.ejs` with your skills and services
4. **Styling**: Customize CSS in the EJS templates

### Add New Pages
1. Create new EJS template in `views/` directory
2. Add route in `server.js`
3. Update navigation in templates

## 📝 Form Validation

The contact form includes comprehensive validation:

- **Name**: 2-50 characters, letters and spaces only
- **Email**: Valid email format, normalized
- **Subject**: 5-100 characters
- **Message**: 10-1000 characters

## 🌟 Features in Detail

### Email Functionality
- Professional HTML email templates
- Reply-to functionality
- Error handling and user feedback
- Secure email transmission

### User Experience
- Real-time character counting
- Form data persistence (localStorage)
- Loading states and feedback
- Mobile-responsive design

### Security
- Input validation and sanitization
- Environment variable protection
- Error handling without exposing server details

## 🚨 Troubleshooting

### Email Not Sending
1. Check email credentials in .env
2. Verify Gmail App Password is correct
3. Check server console for error messages
4. Ensure "Less secure app access" is disabled (use App Password instead)

### Form Validation Errors
1. Check that all required fields are filled
2. Verify email format is correct
3. Ensure message length is within limits

### Server Issues
1. Check if port 3000 is available
2. Verify all dependencies are installed
3. Check console for error messages

## 📧 Contact

For questions or support regarding this portfolio website:
- Email: tisha.portfolio@gmail.com
- GitHub: github.com/TishaShah27

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ by Tisha Shah**