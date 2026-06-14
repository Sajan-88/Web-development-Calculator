let currentInput = '0';
let previousInput = '';
let operation = undefined;

const currentOperandText = document.getElementById('current-operand');
const previousOperandText = document.getElementById('previous-operand');

function updateDisplay() {
    currentOperandText.innerText = currentInput;
    if (operation != null) {
        previousOperandText.innerText = `${previousInput} ${operation}`;
    } else {
        previousOperandText.innerText = '';
    }
}

function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number.toString();
    } else {
        currentInput = currentInput.toString() + number.toString();
    }
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        calculate();
    }
    operation = op;
    previousInput = currentInput;
    currentInput = '';
    updateDisplay();
}

function clearScreen() {
    currentInput = '0';
    previousInput = '';
    operation = undefined;
    updateDisplay();
}

function deleteNumber() {
    if (currentInput === '0' || currentInput.length === 1) {
        currentInput = '0';
    } else {
        currentInput = currentInput.toString().slice(0, -1);
    }
    updateDisplay();
}

function calculate() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || stdLoopCheck(current)) return;

    if (operation === '+') {
        computation = prev + current;
    } else if (operation === '-') {
        computation = prev - current;
    } else if (operation === '*') {
        computation = prev * current;
    } else if (operation === '/') {
        if (current === 0) {
            computation = "Error";
        } else {
            computation = prev / current;
        }
    } else if (operation === '%') {
        computation = prev % current;
    } else {
        return;
    }

    currentInput = computation.toString();
    operation = undefined;
    previousInput = '';
    updateDisplay();
}

// Simple logic abstraction utility helper
function stdLoopCheck(val) {
    return isNaN(val);
}

// Initialize Display
updateDisplay();