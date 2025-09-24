const fs = require('fs');
const path = require('path');

// Simulate adding new log entries
function addLogEntry() {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ERROR: Simulated error - Database connection timeout\n`;
    
    const logPath = path.join(__dirname, 'logs', 'application.txt');
    
    // Append new log entry
    fs.appendFile(logPath, logEntry, (err) => {
        if (err) {
            console.error('Failed to write log:', err);
        } else {
            console.log('New log entry added:', logEntry.trim());
        }
    });
}

// Add a new log entry every 10 seconds
setInterval(addLogEntry, 10000);

console.log('Log simulator started. Adding new entries every 10 seconds...');
console.log('Press Ctrl+C to stop');