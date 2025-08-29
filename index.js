const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Your personal details - CHANGE THESE TO YOUR ACTUAL DETAILS
const USER_DETAILS = {
    full_name: "somil_mathur", // Change to your name in lowercase with underscore
    birth_date: "14112002", // Change to your birth date in ddmmyyyy format
    email: "somilmathur93@gmail.com", // Change to your email
    roll_number: "22BCE2559" // Change to your college roll number
};

// Helper function to categorize data
function processData(data) {
    const result = {
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: 0
    };

    data.forEach(item => {
        const str = String(item);
        
        // Check if it's a number
        if (!isNaN(str) && str.trim() !== '') {
            const num = parseInt(str);
            result.sum += num;
            
            if (num % 2 === 0) {
                result.even_numbers.push(str);
            } else {
                result.odd_numbers.push(str);
            }
        }
        // Check if it's alphabetic
        else if (/^[a-zA-Z]+$/.test(str)) {
            result.alphabets.push(str.toUpperCase());
        }
        // Everything else is special character
        else {
            result.special_characters.push(str);
        }
    });

    return result;
}

// Helper function to create concatenated string
function createConcatString(alphabets) {
    // Join all alphabets and reverse
    const allChars = alphabets.join('').split('').reverse();
    
    let result = '';
    for (let i = 0; i < allChars.length; i++) {
        if (i % 2 === 0) {
            result += allChars[i].toLowerCase();
        } else {
            result += allChars[i].toUpperCase();
        }
    }
    
    return result;
}

// GET endpoint for testing
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Main POST endpoint
app.post('/bfhl', (req, res) => {
    try {
        // Validate request body
        if (!req.body || !req.body.data || !Array.isArray(req.body.data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input. 'data' field must be an array."
            });
        }

        const inputData = req.body.data;
        
        // Process the data
        const processedData = processData(inputData);
        
        // Create concatenated string
        const concatString = createConcatString(processedData.alphabets);
        
        // Create user_id
        const user_id = `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`;
        
        // Prepare response
        const response = {
            is_success: true,
            user_id: user_id,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: processedData.odd_numbers,
            even_numbers: processedData.even_numbers,
            alphabets: processedData.alphabets,
            special_characters: processedData.special_characters,
            sum: processedData.sum.toString(), // Return as string
            concat_string: concatString
        };
        
        res.status(200).json(response);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            message: "Internal server error"
        });
    }
});

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ message: 'BFHL API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        is_success: false,
        message: 'Something went wrong!'
    });
});

// Handle 404 ✅ FIXED
app.use((req, res) => {
    res.status(404).json({
        is_success: false,
        message: 'Endpoint not found'
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;