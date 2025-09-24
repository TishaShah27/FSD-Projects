# Log Viewer App - Error Log Reader

## 📋 Problem Statement
A company stores error logs in .txt files on the server. You need to create a tool for developers to view these logs via a browser. Write an Express JS app that reads a text file and shows its content on a web page. Include error handling if the file is missing or inaccessible. This helps developers debug without accessing the server files directly.

## 🚀 Features
- View all available log files in a web interface
- Read and display .txt log files with syntax highlighting
- Color-coded log levels (ERROR, WARNING, INFO)
- Line numbers for easy debugging
- File statistics (size, lines, last modified)
- Error handling for missing or inaccessible files
- Security measures to prevent path traversal attacks
- Responsive web design

## 📁 Project Structure
```
log-viewer-app/
├── server.js          # Main Express.js server
├── package.json       # Project dependencies
├── logs/              # Directory containing log files
│   ├── application.txt
│   ├── errors.txt
│   └── debug.txt
└── README.md          # This file
```

## 🛠️ Installation & Setup

1. Navigate to the project directory:
   ```bash
   cd log-viewer-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open your browser and go to: `http://localhost:3000`

## 📖 Usage

1. **Home Page**: Lists all available .txt files in the logs directory
2. **View Log**: Click on any log file to view its contents
3. **Add New Logs**: Place .txt files in the `logs/` directory and refresh the page

## 🔒 Security Features
- Only .txt files are accessible
- Path traversal protection
- Input validation for filenames
- Safe HTML escaping for log content

## 🎯 Error Handling
- Missing files: Shows 404 error with helpful message
- Inaccessible files: Shows 500 error with error details
- Invalid file types: Rejects non-.txt files
- Empty files: Shows appropriate message

## 🌈 Log Level Color Coding
- **🔴 ERROR/FATAL**: Red highlight
- **🟡 WARNING**: Yellow highlight  
- **🟢 INFO**: Green highlight
- **⚪ Others**: Default styling

## 📝 Sample Log Files Included
- `application.txt` - General application logs
- `errors.txt` - Error-specific logs
- `debug.txt` - Debug information

## 🔧 Customization
You can modify the styling, add more log levels, or extend functionality by editing `server.js`.

## 💡 Use Case
This tool helps developers debug applications without direct server access, making it perfect for:
- Production environment debugging
- Team collaboration
- Log analysis and monitoring
- Quick error identification