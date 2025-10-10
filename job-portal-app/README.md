# 💼 Job Portal - Resume Upload System

A secure Express.js job portal application that allows users to upload PDF resumes with strict file validation and size limits.

## ✨ Features

### 🔒 **Security & Validation**
- **PDF Files Only** - Accepts only PDF format (.pdf)
- **File Size Limit** - Maximum 2MB per file
- **MIME Type Validation** - Server-side file type checking
- **Safe File Storage** - Files stored in dedicated uploads directory
- **Unique Filenames** - Prevents file name conflicts with timestamps

### 📋 **User Experience**
- **Drag & Drop Interface** - Easy file selection
- **Real-time Validation** - Client-side file checks
- **Upload Progress** - Clear feedback during upload
- **File Preview** - Shows selected file details
- **Upload History** - Lists all uploaded resumes
- **Responsive Design** - Works on all devices

### 🛡️ **Error Handling**
- **File Too Large** - Custom error page for oversized files
- **Wrong File Type** - Specific error for non-PDF files
- **Upload Failures** - Graceful error handling
- **Server Errors** - Professional error pages

## 🚀 Installation & Setup

1. **Navigate to project directory:**
   ```bash
   cd job-portal-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   Visit: http://localhost:3000

## 📁 Project Structure

```
job-portal-app/
├── server.js          # Main Express application
├── package.json       # Dependencies and scripts
├── uploads/           # Directory for uploaded resumes
├── public/            # Static files (if needed)
└── README.md          # This file
```

## 🎯 How to Use

### **For Job Seekers:**
1. Visit the job portal homepage
2. Click "Choose PDF File" to select your resume
3. Ensure file meets requirements (PDF, max 2MB)
4. Click "Upload Resume" to submit
5. Receive confirmation of successful upload

### **File Requirements:**
- **Format:** PDF files only (.pdf)
- **Size:** Maximum 2MB
- **Content:** Professional resume/CV
- **Naming:** Use clear, professional filenames

## 🔧 Technical Features

### **Backend (Express.js)**
- **Multer Middleware** - Handles multipart/form-data uploads
- **File Filtering** - Server-side validation for PDF files
- **Size Limiting** - 2MB maximum file size enforcement
- **Error Handling** - Comprehensive error management
- **File Management** - Automatic directory creation and file naming

### **Frontend**
- **HTML5 File API** - Modern file selection interface
- **JavaScript Validation** - Client-side file checking
- **Responsive CSS** - Mobile-friendly design
- **Real-time Feedback** - Dynamic file information display

### **Security Measures**
- **MIME Type Validation** - Prevents malicious file uploads
- **File Extension Checking** - Double validation for file types
- **Size Restrictions** - Prevents server overload
- **Safe File Storage** - Isolated upload directory
- **Input Sanitization** - Clean file naming

## 📊 Upload Statistics

The application tracks and displays:
- Total number of uploaded resumes
- File upload dates and times
- File sizes in human-readable format
- Original file names (sanitized)

## 🛠️ Configuration

### **Modify Upload Limits:**
```javascript
// In server.js - Change file size limit
const upload = multer({
    limits: {
        fileSize: 5 * 1024 * 1024, // Change to 5MB
    }
});
```

### **Change Upload Directory:**
```javascript
// In server.js - Change upload destination
destination: (req, file, cb) => {
    cb(null, './custom-uploads'); // Change directory
}
```

### **Add More File Types:**
```javascript
// In server.js - Modify file filter
const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || 
        file.mimetype === 'application/msword') {
        cb(null, true);
    } else {
        cb(new Error('Only PDF and DOC files allowed!'), false);
    }
};
```

## 🔍 Error Scenarios Handled

1. **File Too Large (>2MB)**
   - Custom error page with size information
   - Clear instructions for file compression

2. **Wrong File Type (Non-PDF)**
   - Specific error message about PDF requirement
   - Suggestions for file conversion

3. **No File Selected**
   - User-friendly error message
   - Link back to upload form

4. **Server Errors**
   - Generic error page for unexpected issues
   - Professional error handling

## 📱 Browser Compatibility

- **Chrome** - Full support
- **Firefox** - Full support  
- **Safari** - Full support
- **Edge** - Full support
- **Mobile Browsers** - Responsive design

## 🔮 Future Enhancements

Potential additions:
- **User Authentication** - Login/registration system
- **Job Listings** - Browse available positions
- **Application Tracking** - Track application status
- **Email Notifications** - Confirmation emails
- **Admin Dashboard** - Manage uploaded resumes
- **Resume Preview** - PDF viewer integration
- **Database Integration** - Store metadata in database
- **File Encryption** - Enhanced security for sensitive documents

## 📄 License

ISC License - Free to use for educational and commercial projects.

---

**Ready to build your career? Upload your resume today!** 🎯