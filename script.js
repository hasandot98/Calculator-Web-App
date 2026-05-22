const screen = document.getElementById('screen');
let currentInput = '0';

function appendValue(value) {
    // Avoid appending multiple leading zeros or misplaced operators initially
    if (currentInput === '0' && value !== '.') {
        currentInput = value;
    } else {
        currentInput += value;
    }
    updateScreen();
}

function clearScreen() {
    currentInput = '0';
    updateScreen();
}

function updateScreen() {
    screen.value = currentInput;
}

function calculate() {
    try {
        // Runs the mathematical expression securely inside a function string evaluation
        const result = new Function(`return ${currentInput}`)();
        
        if (result !== undefined && !isNaN(result)) {
            // Rounds off deep decimal precision artifacts (e.g. 0.1 + 0.2)
            currentInput = Number(result.toFixed(8)).toString();
        } else {
            currentInput = 'Error';
        }
    } catch (error) {
        currentInput = 'Error';
    }
    updateScreen();
}