const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Function to validate if input is a valid number
function isValidNumber(value) {
    return !isNaN(value) && !isNaN(parseFloat(value)) && isFinite(value);
}

// Function to perform calculations
function calculate(num1, num2, operation) {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    
    switch (operation) {
        case 'add':
            return n1 + n2;
        case 'subtract':
            return n1 - n2;
        case 'multiply':
            return n1 * n2;
        case 'divide':
            if (n2 === 0) {
                throw new Error("Cannot divide by zero! 🚫");
            }
            return n1 / n2;
        default:
            throw new Error("Invalid operation! 🤔");
    }
}

// Main calculator page
app.get('/', (req, res) => {
    const { result, error, calculation } = req.query;
    
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>🧮 Kids Calculator - Fun Math!</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Comic Sans MS', cursive, sans-serif;
                    background: linear-gradient(45deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
                    min-height: 100vh;
                    padding: 20px;
                }
                .container {
                    max-width: 600px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 20px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    overflow: hidden;
                    border: 5px solid #ff6b9d;
                }
                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 30px;
                    text-align: center;
                }
                .header h1 {
                    font-size: 2.5em;
                    margin-bottom: 10px;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                }
                .header p {
                    font-size: 1.2em;
                    opacity: 0.9;
                }
                .calculator-form {
                    padding: 40px;
                    background: #f8f9ff;
                }
                .input-group {
                    margin-bottom: 25px;
                }
                .input-group label {
                    display: block;
                    font-size: 1.3em;
                    color: #333;
                    margin-bottom: 8px;
                    font-weight: bold;
                }
                .input-group input {
                    width: 100%;
                    padding: 15px;
                    font-size: 1.2em;
                    border: 3px solid #ddd;
                    border-radius: 10px;
                    background: white;
                    transition: border-color 0.3s;
                }
                .input-group input:focus {
                    border-color: #667eea;
                    outline: none;
                    box-shadow: 0 0 10px rgba(102, 126, 234, 0.3);
                }
                .operation-buttons {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 15px;
                    margin: 30px 0;
                }
                .operation-btn {
                    padding: 20px;
                    font-size: 1.3em;
                    font-weight: bold;
                    border: none;
                    border-radius: 15px;
                    cursor: pointer;
                    transition: all 0.3s;
                    font-family: inherit;
                }
                .operation-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                }
                .add-btn {
                    background: #4ecdc4;
                    color: white;
                }
                .subtract-btn {
                    background: #ff6b9d;
                    color: white;
                }
                .multiply-btn {
                    background: #45b7d1;
                    color: white;
                }
                .divide-btn {
                    background: #f9ca24;
                    color: white;
                }
                .clear-btn {
                    width: 100%;
                    padding: 15px;
                    font-size: 1.1em;
                    background: #e74c3c;
                    color: white;
                    border: none;
                    border-radius: 10px;
                    cursor: pointer;
                    margin-top: 15px;
                    transition: background 0.3s;
                }
                .clear-btn:hover {
                    background: #c0392b;
                }
                .result-display {
                    background: #e8f8f5;
                    padding: 30px;
                    margin: 20px 0;
                    border-radius: 15px;
                    border: 3px solid #4ecdc4;
                    text-align: center;
                    animation: fadeIn 0.5s ease-in;
                }
                .result-display h3 {
                    color: #2c3e50;
                    font-size: 1.5em;
                    margin-bottom: 15px;
                }
                .calculation-text {
                    font-size: 1.5em;
                    color: #333;
                    margin: 10px 0;
                }
                .result-value {
                    font-size: 2.5em;
                    color: #e74c3c;
                    font-weight: bold;
                    margin: 15px 0;
                }
                .error-display {
                    background: #fff2f2;
                    padding: 25px;
                    margin: 20px 0;
                    border-radius: 15px;
                    border: 3px solid #ff6b9d;
                    text-align: center;
                    animation: shake 0.5s ease-in-out;
                }
                .error-display h3 {
                    color: #e74c3c;
                    font-size: 1.3em;
                    margin-bottom: 10px;
                }
                .error-display p {
                    color: #666;
                    font-size: 1.1em;
                    line-height: 1.5;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🧮 Kids Calculator</h1>
                    <p>Let's have fun with numbers! 🎉</p>
                </div>
                
                <div class="calculator-form">
                    <form method="POST" action="/calculate">
                        <div class="input-group">
                            <label for="number1">🔢 First Number:</label>
                            <input type="text" id="number1" name="number1" placeholder="Enter your first number..." required>
                        </div>
                        
                        <div class="input-group">
                            <label for="number2">🔢 Second Number:</label>
                            <input type="text" id="number2" name="number2" placeholder="Enter your second number..." required>
                        </div>
                        
                        <div class="operation-buttons">
                            <button type="submit" name="operation" value="add" class="operation-btn add-btn">
                                ➕ Add
                            </button>
                            <button type="submit" name="operation" value="subtract" class="operation-btn subtract-btn">
                                ➖ Subtract
                            </button>
                            <button type="submit" name="operation" value="multiply" class="operation-btn multiply-btn">
                                ✖️ Multiply
                            </button>
                            <button type="submit" name="operation" value="divide" class="operation-btn divide-btn">
                                ➗ Divide
                            </button>
                        </div>
                        
                        <button type="reset" class="clear-btn">
                            🧽 Clear All
                        </button>
                    </form>
                    
                    ${result ? `
                        <div class="result-display">
                            <h3>Result:</h3>
                            <div class="calculation-text">${calculation}</div>
                            <div class="result-value">${result}</div>
                        </div>
                    ` : ''}
                    
                    ${error ? `
                        <div class="error-display">
                            <h3>Error:</h3>
                            <p>${error}</p>
                            <p style="margin-top: 15px;"><strong>Tip:</strong> Please enter only numbers</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        </body>
        </html>
    `);
});

// Handle calculation
app.post('/calculate', (req, res) => {
    const { number1, number2, operation } = req.body;
    
    try {
        // Validate inputs
        if (!number1 || !number2) {
            throw new Error("Please enter both numbers! 📝");
        }
        
        if (!isValidNumber(number1)) {
            throw new Error("First number is not valid! Please enter numbers only (like 5, 10, 2.5) 🔢");
        }
        
        if (!isValidNumber(number2)) {
            throw new Error("Second number is not valid! Please enter numbers only (like 5, 10, 2.5) 🔢");
        }
        
        // Perform calculation
        const result = calculate(number1, number2, operation);
        const operationSymbols = {
            'add': '➕',
            'subtract': '➖', 
            'multiply': '✖️',
            'divide': '➗'
        };
        
        const calculation = `${number1} ${operationSymbols[operation]} ${number2} =`;
        
        // Redirect back to main page with result
        res.redirect(`/?result=${encodeURIComponent(result)}&calculation=${encodeURIComponent(calculation)}`);
        
    } catch (error) {
        // Redirect back to main page with error
        res.redirect(`/?error=${encodeURIComponent(error.message)}`);
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Page Not Found</h1>
        <p>This page doesn't exist!</p>
        <a href="/">← Go to Calculator</a>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`🧮 Kids Calculator running at http://localhost:${PORT}`);
    console.log(`🎉 Ready for some fun math problems!`);
});

module.exports = app;