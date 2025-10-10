const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Create uploads directory if it doesn't exist
        const uploadDir = './uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Generate unique filename with timestamp
        const timestamp = Date.now();
        const originalName = file.originalname.replace(/\s+/g, '_'); // Replace spaces with underscores
        cb(null, `${timestamp}_${originalName}`);
    }
});

// File filter for PDF files only
const fileFilter = (req, file, cb) => {
    // Check if file is PDF
    if (file.mimetype === 'application/pdf') {
        cb(null, true);
    } else {
        cb(new Error('Only PDF files are allowed!'), false);
    }
};

// Configure multer with size limit (2MB)
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 2 * 1024 * 1024, // 2MB in bytes
    },
    fileFilter: fileFilter
});

// Function to get file size in human readable format
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Function to get uploaded files list
function getUploadedFiles() {
    const uploadDir = './uploads';
    if (!fs.existsSync(uploadDir)) {
        return [];
    }
    
    const files = fs.readdirSync(uploadDir);
    return files.map(filename => {
        const filePath = path.join(uploadDir, filename);
        const stats = fs.statSync(filePath);
        return {
            filename: filename,
            originalName: filename.split('_').slice(1).join('_'), // Remove timestamp prefix
            size: formatFileSize(stats.size),
            uploadDate: stats.birthtime.toLocaleDateString(),
            uploadTime: stats.birthtime.toLocaleTimeString()
        };
    }).sort((a, b) => new Date(b.uploadDate + ' ' + b.uploadTime) - new Date(a.uploadDate + ' ' + a.uploadTime));
}

// Main job portal page
app.get('/', (req, res) => {
    const uploadedFiles = getUploadedFiles();
    
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>💼 Job Portal - Resume Upload</title>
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
                    max-width: 800px;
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
                .header p {
                    font-size: 1.2em;
                    opacity: 0.9;
                }
                .upload-section {
                    padding: 40px;
                }
                .upload-form {
                    background: #f8f9fa;
                    padding: 30px;
                    border-radius: 10px;
                    border: 2px dashed #dee2e6;
                    text-align: center;
                    transition: all 0.3s;
                }
                .upload-form:hover {
                    border-color: #667eea;
                    background: #f0f4ff;
                }
                .upload-form h3 {
                    color: #2c3e50;
                    margin-bottom: 20px;
                    font-size: 1.5em;
                }
                .file-input-wrapper {
                    position: relative;
                    display: inline-block;
                    margin: 20px 0;
                }
                .file-input {
                    position: absolute;
                    opacity: 0;
                    width: 100%;
                    height: 100%;
                    cursor: pointer;
                }
                .file-input-button {
                    display: inline-block;
                    padding: 15px 30px;
                    background: #667eea;
                    color: white;
                    border-radius: 8px;
                    font-weight: bold;
                    transition: all 0.3s;
                    cursor: pointer;
                }
                .file-input-button:hover {
                    background: #5a67d8;
                    transform: translateY(-2px);
                }
                .upload-requirements {
                    background: #e3f2fd;
                    padding: 20px;
                    border-radius: 8px;
                    margin: 20px 0;
                    border-left: 4px solid #2196f3;
                }
                .upload-requirements h4 {
                    color: #1565c0;
                    margin-bottom: 10px;
                }
                .upload-requirements ul {
                    color: #1976d2;
                    padding-left: 20px;
                }
                .upload-requirements li {
                    margin: 5px 0;
                }
                .submit-btn {
                    background: #28a745;
                    color: white;
                    padding: 15px 40px;
                    border: none;
                    border-radius: 8px;
                    font-size: 1.1em;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s;
                    margin-top: 20px;
                }
                .submit-btn:hover {
                    background: #218838;
                    transform: translateY(-2px);
                }
                .submit-btn:disabled {
                    background: #6c757d;
                    cursor: not-allowed;
                    transform: none;
                }
                .files-section {
                    padding: 0 40px 40px 40px;
                }
                .files-section h3 {
                    color: #2c3e50;
                    margin-bottom: 20px;
                    font-size: 1.4em;
                }
                .files-list {
                    background: #f8f9fa;
                    border-radius: 10px;
                    overflow: hidden;
                }
                .file-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 15px 20px;
                    border-bottom: 1px solid #dee2e6;
                    transition: background 0.3s;
                }
                .file-item:hover {
                    background: #e9ecef;
                }
                .file-item:last-child {
                    border-bottom: none;
                }
                .file-info {
                    flex: 1;
                }
                .file-name {
                    font-weight: bold;
                    color: #2c3e50;
                    margin-bottom: 5px;
                }
                .file-details {
                    color: #6c757d;
                    font-size: 0.9em;
                }
                .file-size {
                    background: #e3f2fd;
                    color: #1565c0;
                    padding: 5px 10px;
                    border-radius: 15px;
                    font-size: 0.8em;
                    font-weight: bold;
                }
                .no-files {
                    text-align: center;
                    padding: 40px;
                    color: #6c757d;
                    font-style: italic;
                }
                .selected-file {
                    margin: 15px 0;
                    padding: 10px 15px;
                    background: #d4edda;
                    border: 1px solid #c3e6cb;
                    border-radius: 5px;
                    color: #155724;
                }
                .icon {
                    font-size: 2em;
                    margin-bottom: 15px;
                    color: #667eea;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>💼 Job Portal</h1>
                    <p>Upload your resume to apply for amazing opportunities</p>
                </div>
                
                <div class="upload-section">
                    <form action="/upload" method="POST" enctype="multipart/form-data" class="upload-form" id="uploadForm">
                        <div class="icon">📄</div>
                        <h3>Upload Your Resume</h3>
                        
                        <div class="file-input-wrapper">
                            <input type="file" name="resume" id="resumeFile" class="file-input" accept=".pdf" required>
                            <label for="resumeFile" class="file-input-button">
                                📎 Choose PDF File
                            </label>
                        </div>
                        
                        <div id="selectedFile" class="selected-file" style="display: none;"></div>
                        
                        <div class="upload-requirements">
                            <h4>📋 Upload Requirements:</h4>
                            <ul>
                                <li><strong>File Type:</strong> PDF files only (.pdf)</li>
                                <li><strong>File Size:</strong> Maximum 2MB</li>
                                <li><strong>Content:</strong> Your professional resume/CV</li>
                                <li><strong>File Name:</strong> Use a clear, professional name</li>
                            </ul>
                        </div>
                        
                        <button type="submit" class="submit-btn" id="submitBtn" disabled>
                            🚀 Upload Resume
                        </button>
                    </form>
                </div>
                
                <div class="files-section">
                    <h3>📂 Uploaded Resumes (${uploadedFiles.length})</h3>
                    <div class="files-list">
                        ${uploadedFiles.length > 0 ? 
                            uploadedFiles.map(file => `
                                <div class="file-item">
                                    <div class="file-info">
                                        <div class="file-name">📄 ${file.originalName}</div>
                                        <div class="file-details">Uploaded on ${file.uploadDate} at ${file.uploadTime}</div>
                                    </div>
                                    <div class="file-size">${file.size}</div>
                                </div>
                            `).join('') 
                            : '<div class="no-files">No resumes uploaded yet. Be the first to apply! 🎯</div>'
                        }
                    </div>
                </div>
            </div>
            
            <script>
                const fileInput = document.getElementById('resumeFile');
                const selectedFileDiv = document.getElementById('selectedFile');
                const submitBtn = document.getElementById('submitBtn');
                
                fileInput.addEventListener('change', function(e) {
                    const file = e.target.files[0];
                    if (file) {
                        const fileSize = (file.size / (1024 * 1024)).toFixed(2);
                        selectedFileDiv.innerHTML = \`
                            <strong>Selected File:</strong> \${file.name}<br>
                            <strong>Size:</strong> \${fileSize} MB<br>
                            <strong>Type:</strong> \${file.type}
                        \`;
                        selectedFileDiv.style.display = 'block';
                        submitBtn.disabled = false;
                        
                        // Check file size
                        if (file.size > 2 * 1024 * 1024) {
                            selectedFileDiv.style.background = '#f8d7da';
                            selectedFileDiv.style.borderColor = '#f5c6cb';
                            selectedFileDiv.style.color = '#721c24';
                            selectedFileDiv.innerHTML += '<br><strong>⚠️ Warning:</strong> File is too large (max 2MB)';
                            submitBtn.disabled = true;
                        }
                        
                        // Check file type
                        if (file.type !== 'application/pdf') {
                            selectedFileDiv.style.background = '#f8d7da';
                            selectedFileDiv.style.borderColor = '#f5c6cb';
                            selectedFileDiv.style.color = '#721c24';
                            selectedFileDiv.innerHTML += '<br><strong>⚠️ Warning:</strong> Only PDF files are allowed';
                            submitBtn.disabled = true;
                        }
                    } else {
                        selectedFileDiv.style.display = 'none';
                        submitBtn.disabled = true;
                    }
                });
            </script>
        </body>
        </html>
    `);
});

// Handle file upload
app.post('/upload', upload.single('resume'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Upload Error</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 40px; background: #f8f9fa; }
                        .error-container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; text-align: center; }
                        .error-icon { font-size: 3em; margin-bottom: 20px; }
                        h1 { color: #dc3545; margin-bottom: 20px; }
                        .back-btn { display: inline-block; margin-top: 20px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
                    </style>
                </head>
                <body>
                    <div class="error-container">
                        <div class="error-icon">❌</div>
                        <h1>Upload Failed</h1>
                        <p>No file was selected or file upload failed.</p>
                        <a href="/" class="back-btn">← Try Again</a>
                    </div>
                </body>
                </html>
            `);
        }
        
        // Success response
        res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Upload Success</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 40px; background: #f8f9fa; }
                    .success-container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; text-align: center; }
                    .success-icon { font-size: 3em; margin-bottom: 20px; }
                    h1 { color: #28a745; margin-bottom: 20px; }
                    .file-info { background: #d4edda; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: left; }
                    .back-btn { display: inline-block; margin-top: 20px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
                </style>
            </head>
            <body>
                <div class="success-container">
                    <div class="success-icon">✅</div>
                    <h1>Resume Uploaded Successfully!</h1>
                    <p>Your resume has been uploaded and is now available for review by our HR team.</p>
                    
                    <div class="file-info">
                        <strong>📄 File Details:</strong><br>
                        <strong>Original Name:</strong> ${req.file.originalname}<br>
                        <strong>File Size:</strong> ${formatFileSize(req.file.size)}<br>
                        <strong>Upload Time:</strong> ${new Date().toLocaleString()}<br>
                        <strong>Status:</strong> Successfully uploaded ✓
                    </div>
                    
                    <p>Thank you for your application! We'll review your resume and get back to you soon.</p>
                    <a href="/" class="back-btn">← Upload Another Resume</a>
                </div>
            </body>
            </html>
        `);
        
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).send('Server error during upload');
    }
});

// Error handling middleware for multer errors
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>File Too Large</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 40px; background: #f8f9fa; }
                        .error-container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; text-align: center; }
                        .error-icon { font-size: 3em; margin-bottom: 20px; }
                        h1 { color: #dc3545; margin-bottom: 20px; }
                        .back-btn { display: inline-block; margin-top: 20px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
                    </style>
                </head>
                <body>
                    <div class="error-container">
                        <div class="error-icon">📏</div>
                        <h1>File Too Large</h1>
                        <p>The file you're trying to upload is too large.</p>
                        <p><strong>Maximum allowed size:</strong> 2MB</p>
                        <p>Please compress your PDF or choose a smaller file.</p>
                        <a href="/" class="back-btn">← Try Again</a>
                    </div>
                </body>
                </html>
            `);
        }
    } else if (error.message === 'Only PDF files are allowed!') {
        return res.status(400).send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Invalid File Type</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 40px; background: #f8f9fa; }
                    .error-container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; text-align: center; }
                    .error-icon { font-size: 3em; margin-bottom: 20px; }
                    h1 { color: #dc3545; margin-bottom: 20px; }
                    .back-btn { display: inline-block; margin-top: 20px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
                </style>
            </head>
            <body>
                <div class="error-container">
                    <div class="error-icon">📄</div>
                    <h1>Invalid File Type</h1>
                    <p>Only PDF files are allowed for resume uploads.</p>
                    <p><strong>Accepted format:</strong> .pdf files only</p>
                    <p>Please convert your resume to PDF format and try again.</p>
                    <a href="/" class="back-btn">← Try Again</a>
                </div>
            </body>
            </html>
        `);
    }
    
    // Generic error
    res.status(500).send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Server Error</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; background: #f8f9fa; }
                .error-container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; text-align: center; }
                .error-icon { font-size: 3em; margin-bottom: 20px; }
                h1 { color: #dc3545; margin-bottom: 20px; }
                .back-btn { display: inline-block; margin-top: 20px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
            </style>
        </head>
        <body>
            <div class="error-container">
                <div class="error-icon">⚠️</div>
                <h1>Server Error</h1>
                <p>Something went wrong on our end. Please try again later.</p>
                <a href="/" class="back-btn">← Go Back</a>
            </div>
        </body>
        </html>
    `);
});

// 404 handler
app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <a href="/">← Go to Job Portal</a>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`💼 Job Portal running at http://localhost:${PORT}`);
    console.log(`📁 Upload directory: ./uploads`);
    console.log(`📄 Accepting PDF files up to 2MB`);
});

module.exports = app;