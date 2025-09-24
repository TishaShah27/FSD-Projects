const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from public directory
app.use(express.static('public'));

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

// Route to display available log files
app.get('/', (req, res) => {
    try {
        const logFiles = fs.readdirSync(logsDir).filter(file => file.endsWith('.txt'));
        
        let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Log Viewer - Error Log Reader</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; background-color: #f5f5f5; }
                .container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
                h1 { color: #333; text-align: center; margin-bottom: 30px; }
                .file-list { margin-bottom: 30px; }
                .file-link { display: inline-block; margin: 5px 10px; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px; }
                .file-link:hover { background-color: #0056b3; }
                .upload-section { border: 2px dashed #ddd; padding: 20px; text-align: center; margin-top: 20px; }
                .no-files { color: #666; font-style: italic; text-align: center; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🔍 Log Viewer - Error Log Reader</h1>
                <p><strong>Purpose:</strong> This tool helps developers view error logs from .txt files stored on the server without direct server access.</p>
                
                <div class="file-list">
                    <h3>Available Log Files:</h3>`;
        
        if (logFiles.length === 0) {
            html += '<p class="no-files">No log files found. Add some .txt files to the logs directory.</p>';
        } else {
            logFiles.forEach(file => {
                html += `<a href="/logs/${file}" class="file-link">📄 ${file}</a>`;
            });
        }
        
        html += `
                </div>
                
                <div class="upload-section">
                    <h4>For Testing:</h4>
                    <p>Add .txt files to the <code>logs/</code> directory to view them here.</p>
                    <p><em>Example files: error.txt, debug.txt, application.txt</em></p>
                </div>
            </div>
        </body>
        </html>`;
        
        res.send(html);
    } catch (error) {
        res.status(500).send(`
            <h1>Server Error</h1>
            <p>Unable to read logs directory: ${error.message}</p>
        `);
    }
});

// Route to view specific log file
app.get('/logs/:filename', (req, res) => {
    const filename = req.params.filename;
    const filepath = path.join(logsDir, filename);
    
    // Security check - ensure filename ends with .txt and doesn't contain path traversal
    if (!filename.endsWith('.txt') || filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
        return res.status(400).send(`
            <h1>Invalid File</h1>
            <p>Only .txt files are allowed.</p>
            <a href="/">← Back to Log List</a>
        `);
    }
    
    // Check if file exists
    if (!fs.existsSync(filepath)) {
        return res.status(404).send(`
            <h1>File Not Found</h1>
            <p>The log file "${filename}" does not exist.</p>
            <a href="/">← Back to Log List</a>
        `);
    }
    
    try {
        const logContent = fs.readFileSync(filepath, 'utf8');
        const lines = logContent.split('\n');
        
        let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Log Viewer - ${filename}</title>
            <style>
                body { font-family: 'Courier New', monospace; margin: 0; background-color: #1e1e1e; color: #fff; }
                .header { background-color: #333; padding: 20px; border-bottom: 2px solid #555; }
                .header h1 { margin: 0; color: #fff; }
                .nav { margin-top: 10px; }
                .nav a { color: #4CAF50; text-decoration: none; margin-right: 20px; }
                .nav a:hover { text-decoration: underline; }
                .log-content { padding: 20px; max-height: 80vh; overflow-y: auto; }
                .log-line { margin: 2px 0; padding: 5px; border-left: 3px solid transparent; }
                .error { border-left-color: #ff4444; background-color: rgba(255, 68, 68, 0.1); }
                .warning { border-left-color: #ffaa00; background-color: rgba(255, 170, 0, 0.1); }
                .info { border-left-color: #4CAF50; background-color: rgba(76, 175, 80, 0.1); }
                .line-number { color: #666; margin-right: 10px; user-select: none; }
                .stats { background-color: #333; padding: 15px; margin-bottom: 20px; border-radius: 5px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>📄 ${filename}</h1>
                <div class="nav">
                    <a href="/">← Back to Log List</a>
                    <span>|</span>
                    <a href="/logs/${filename}">🔄 Refresh</a>
                </div>
            </div>
            
            <div class="log-content">
                <div class="stats">
                    <strong>File Statistics:</strong>
                    Total Lines: ${lines.length} | 
                    File Size: ${(fs.statSync(filepath).size / 1024).toFixed(2)} KB |
                    Last Modified: ${fs.statSync(filepath).mtime.toLocaleString()}
                </div>`;
        
        if (logContent.trim() === '') {
            html += '<p style="color: #666; font-style: italic;">This log file is empty.</p>';
        } else {
            lines.forEach((line, index) => {
                let lineClass = '';
                const lowerLine = line.toLowerCase();
                
                if (lowerLine.includes('error') || lowerLine.includes('fatal')) {
                    lineClass = 'error';
                } else if (lowerLine.includes('warning') || lowerLine.includes('warn')) {
                    lineClass = 'warning';
                } else if (lowerLine.includes('info')) {
                    lineClass = 'info';
                }
                
                const lineNumber = (index + 1).toString().padStart(4, ' ');
                const escapedLine = line.replace(/</g, '&lt;').replace(/>/g, '&gt;');
                
                html += `<div class="log-line ${lineClass}">
                    <span class="line-number">${lineNumber}:</span>${escapedLine}
                </div>`;
            });
        }
        
        html += `
            </div>
        </body>
        </html>`;
        
        res.send(html);
        
    } catch (error) {
        res.status(500).send(`
            <h1>Error Reading File</h1>
            <p>Unable to read "${filename}": ${error.message}</p>
            <p>This could be due to file permissions or the file being in use.</p>
            <a href="/">← Back to Log List</a>
        `);
    }
});

// Handle 404 for any other routes
app.use((req, res) => {
    res.status(404).send(`
        <h1>Page Not Found</h1>
        <p>The requested page does not exist.</p>
        <a href="/">← Back to Log List</a>
    `);
});

app.listen(PORT, () => {
    console.log(`🚀 Log Viewer Server running on http://localhost:${PORT}`);
    console.log(`📁 Looking for log files in: ${logsDir}`);
});