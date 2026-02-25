const display = document.querySelector('.display');
let expression = '0';

// Append value to display
function appendToDisplay(value) {
    // Clear error state if exists
    if (display.classList.contains('error')) {
        display.classList.remove('error');
        expression = '0';
    }

    // Handle operators
    if (value === '+' || value === '-' || value === '*' || value === '/') {
        // Don't allow operator as first input
        if (expression === '0') {
            return;
        }

        // Prevent consecutive operators
        const lastChar = expression[expression.length - 1];
        if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/' || lastChar === '.') {
            // Replace the last operator
            expression = expression.slice(0, -1) + value;
        } else {
            expression += value;
        }
    }
    // Handle decimal point
    else if (value === '.') {
        // Prevent multiple decimal points in same number
        const numbers = expression.split(/[\+\-\*/]/);
        const lastNumber = numbers[numbers.length - 1];

        if (!lastNumber.includes('.')) {
            if (expression === '0') {
                expression = '0.';
            } else {
                expression += value;
            }
        }
    }
    // Handle numbers
    else {
        if (expression === '0') {
            expression = value;
        } else {
            expression += value;
        }
    }

    updateDisplay();
}

// Update the display
function updateDisplay() {
    display.textContent = expression;
}

// Calculate the result
function calculateResult() {
    try {
        if (expression === '0' || expression === '') {
            return;
        }

        // Check if expression ends with an operator
        const lastChar = expression[expression.length - 1];
        if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/') {
            showError('E r r o r ! !');
            return;
        }

        // Validate expression
        if (!isValidExpression(expression)) {
            showError('Error: Invalid input');
            return;
        }

        // Replace display operators with standard operators for calculation
        const calc = expression.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-');

        // Evaluate the expression
        const result = Function('"use strict"; return (' + calc + ')')();

        // Check for valid result
        if (isNaN(result) || !isFinite(result)) {
            showError('Error: Invalid result');
            return;
        }

        // Display result
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        showError('Error: Invalid calc');
    }
}

// Validate expression format
function isValidExpression(expr) {
    // Should contain only numbers, operators, and decimal points
    const validPattern = /^[\d+\-*/÷×.]+$/;
    if (!validPattern.test(expr)) {
        return false;
    }

    // Check for division by zero patterns
    if (expr.includes('/0') || expr.includes('÷0')) {
        return false;
    }

    return true;
}

// Show error message
function showError(message) {
    display.classList.add('error');
    display.textContent = message;
    expression = '0';
}

// Clear display
function clearDisplay() {
    expression = '0';
    display.classList.remove('error');
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    // Prevent input if error is showing (except for C to clear)
    if (display.classList.contains('error') && e.key !== 'c' && e.key !== 'C') {
        e.preventDefault();
        return;
    }

    if (e.key >= '0' && e.key <= '9') {
        appendToDisplay(e.key);
        e.preventDefault();
    } else if (e.key === '.') {
        appendToDisplay('.');
        e.preventDefault();
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        appendToDisplay(e.key);
        e.preventDefault();
    } else if (e.key === 'Enter' || e.key === '=') {
        calculateResult();
        e.preventDefault();
    } else if (e.key === 'c' || e.key === 'C') {
        clearDisplay();
        e.preventDefault();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        if (!display.classList.contains('error')) {
            if (expression.length > 1) {
                expression = expression.slice(0, -1);
            } else {
                expression = '0';
            }
            updateDisplay();
        }
    }
});
