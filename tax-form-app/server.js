const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Function to validate if input is a valid number
function isValidNumber(value) {
    return !isNaN(value) && !isNaN(parseFloat(value)) && isFinite(value) && parseFloat(value) >= 0;
}

// Function to calculate tax based on total income
function calculateTax(totalIncome) {
    let tax = 0;
    
    // Tax brackets (simplified)
    if (totalIncome <= 10000) {
        tax = 0; // No tax for income up to $10,000
    } else if (totalIncome <= 40000) {
        tax = (totalIncome - 10000) * 0.10; // 10% tax for income $10,001 - $40,000
    } else if (totalIncome <= 85000) {
        tax = 3000 + (totalIncome - 40000) * 0.22; // 22% tax for income $40,001 - $85,000
    } else {
        tax = 12900 + (totalIncome - 85000) * 0.24; // 24% tax for income above $85,000
    }
    
    return Math.round(tax * 100) / 100; // Round to 2 decimal places
}

// Function to determine tax bracket
function getTaxBracket(totalIncome) {
    if (totalIncome <= 10000) {
        return "0% - No Tax";
    } else if (totalIncome <= 40000) {
        return "10% - Low Income";
    } else if (totalIncome <= 85000) {
        return "22% - Middle Income";
    } else {
        return "24% - High Income";
    }
}

// Function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Main tax form page
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Tax Income Calculator',
        result: null,
        error: null,
        income1: '',
        income2: ''
    });
});

// Handle form submission
app.post('/calculate', (req, res) => {
    const { income1, income2 } = req.body;
    
    try {
        // Validate inputs
        if (!income1 || !income2) {
            throw new Error('Please enter income from both sources');
        }
        
        if (!isValidNumber(income1)) {
            throw new Error('Income Source 1 must be a valid positive number');
        }
        
        if (!isValidNumber(income2)) {
            throw new Error('Income Source 2 must be a valid positive number');
        }
        
        // Convert to numbers and calculate total
        const source1 = parseFloat(income1);
        const source2 = parseFloat(income2);
        const totalIncome = source1 + source2;
        
        // Calculate tax
        const taxOwed = calculateTax(totalIncome);
        const taxBracket = getTaxBracket(totalIncome);
        const afterTaxIncome = totalIncome - taxOwed;
        const effectiveTaxRate = (taxOwed / totalIncome) * 100;
        
        // Prepare result data
        const result = {
            source1: source1,
            source2: source2,
            total: totalIncome,
            source1Formatted: formatCurrency(source1),
            source2Formatted: formatCurrency(source2),
            totalFormatted: formatCurrency(totalIncome),
            taxOwed: taxOwed,
            taxOwedFormatted: formatCurrency(taxOwed),
            taxBracket: taxBracket,
            afterTaxIncome: afterTaxIncome,
            afterTaxIncomeFormatted: formatCurrency(afterTaxIncome),
            effectiveTaxRate: effectiveTaxRate.toFixed(2)
        };
        
        // Render with results
        res.render('index', {
            title: 'Tax Income Calculator',
            result: result,
            error: null,
            income1: income1,
            income2: income2
        });
        
    } catch (error) {
        // Render with error
        res.render('index', {
            title: 'Tax Income Calculator',
            result: null,
            error: error.message,
            income1: income1 || '',
            income2: income2 || ''
        });
    }
});

// Results page (alternative route)
app.get('/results', (req, res) => {
    const { source1, source2, total } = req.query;
    
    if (!source1 || !source2 || !total) {
        return res.redirect('/');
    }
    
    const result = {
        source1: parseFloat(source1),
        source2: parseFloat(source2),
        total: parseFloat(total),
        source1Formatted: formatCurrency(parseFloat(source1)),
        source2Formatted: formatCurrency(parseFloat(source2)),
        totalFormatted: formatCurrency(parseFloat(total))
    };
    
    res.render('results', {
        title: 'Tax Calculation Results',
        result: result
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Page Not Found',
        message: 'The page you are looking for does not exist.',
        code: 404
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).render('error', {
        title: 'Server Error',
        message: 'Something went wrong on our end.',
        code: 500
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`💰 Tax Form Calculator running at http://localhost:${PORT}`);
    console.log(`📊 Ready to calculate your total income from multiple sources!`);
});

module.exports = app;