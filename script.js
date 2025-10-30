/**
 * Calculator Class
 * Manages all calculator state and operations
 */
class Calculator {
  constructor(previousDisplayElement, currentDisplayElement) {
    this.previousDisplayElement = previousDisplayElement;
    this.currentDisplayElement = currentDisplayElement;
    this.clear();
  }

  /**
   * Clear all calculator values and reset to initial state
   */
  clear() {
    this.currentOperand = '0';
    this.previousOperand = '';
    this.operation = undefined;
    this.shouldResetDisplay = false;
  }

  /**
   * Delete the last digit from current operand
   */
  delete() {
    if (this.currentOperand === 'Error') {
      this.clear();
      return;
    }
    
    if (this.currentOperand.length === 1) {
      this.currentOperand = '0';
    } else {
      this.currentOperand = this.currentOperand.slice(0, -1);
    }
  }

  /**
   * Append a number to the current operand
   * @param {string} number - The number to append
   */
  appendNumber(number) {
    // Reset display if we just finished a calculation
    if (this.shouldResetDisplay) {
      this.currentOperand = '0';
      this.shouldResetDisplay = false;
    }
    
    // If current operand is Error, clear and start fresh
    if (this.currentOperand === 'Error') {
      this.clear();
    }
    
    // Replace initial 0 with the first number
    if (this.currentOperand === '0') {
      this.currentOperand = number;
    } else {
      this.currentOperand += number;
    }
  }

  /**
   * Append a decimal point to the current operand
   * Prevents multiple decimal points in one number
   */
  appendDecimal() {
    if (this.shouldResetDisplay) {
      this.currentOperand = '0';
      this.shouldResetDisplay = false;
    }
    
    if (this.currentOperand === 'Error') {
      this.clear();
    }
    
    // Only add decimal if there isn't one already
    if (!this.currentOperand.includes('.')) {
      this.currentOperand += '.';
    }
  }

  /**
   * Choose an operation (+, -, ×, ÷)
   * @param {string} operation - The operation to perform
   */
  chooseOperation(operation) {
    if (this.currentOperand === 'Error') {
      this.clear();
      return;
    }
    
    // If there's already a previous operand, compute the result first
    if (this.previousOperand !== '') {
      this.compute();
    }
    
    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.shouldResetDisplay = true;
  }

  /**
   * Perform the calculation based on the selected operation
   */
  compute() {
    let computation;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);
    
    // If either value is not a number, don't compute
    if (isNaN(prev) || isNaN(current)) return;
    
    // Perform the appropriate operation
    switch (this.operation) {
      case '+':
        computation = prev + current;
        break;
      case '-':
        computation = prev - current;
        break;
      case '×':
        computation = prev * current;
        break;
      case '÷':
        // Handle division by zero
        if (current === 0) {
          this.currentOperand = 'Error';
          this.previousOperand = '';
          this.operation = undefined;
          this.shouldResetDisplay = true;
          return;
        }
        computation = prev / current;
        break;
      default:
        return;
    }
    
    // Round to avoid floating point precision errors
    // Display up to 10 decimal places, removing trailing zeros
    computation = Math.round(computation * 10000000000) / 10000000000;
    
    this.currentOperand = computation.toString();
    this.operation = undefined;
    this.previousOperand = '';
    this.shouldResetDisplay = true;
  }

  /**
   * Format a number for display with proper comma separators
   * @param {string} number - The number to format
   * @returns {string} - The formatted number
   */
  getDisplayNumber(number) {
    if (number === 'Error') return number;
    
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];
    let integerDisplay;
    
    if (isNaN(integerDigits)) {
      integerDisplay = '';
    } else {
      // Format with comma separators for thousands
      integerDisplay = integerDigits.toLocaleString('en', {
        maximumFractionDigits: 0
      });
    }
    
    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  /**
   * Update the display with current values
   */
  updateDisplay() {
    this.currentDisplayElement.textContent = this.getDisplayNumber(this.currentOperand);
    
    if (this.operation != null) {
      this.previousDisplayElement.textContent = 
        `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
    } else {
      this.previousDisplayElement.textContent = '';
    }
  }
}

// Initialize the calculator
const previousDisplayElement = document.getElementById('previousDisplay');
const currentDisplayElement = document.getElementById('currentDisplay');
const calculator = new Calculator(previousDisplayElement, currentDisplayElement);

// Get all buttons
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-action="equals"]');
const clearButton = document.querySelector('[data-action="clear"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const decimalButton = document.querySelector('[data-action="decimal"]');

// Add event listeners for number buttons
numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    calculator.appendNumber(button.dataset.number);
    calculator.updateDisplay();
  });
});

// Add event listeners for operator buttons
operatorButtons.forEach(button => {
  button.addEventListener('click', () => {
    calculator.chooseOperation(button.dataset.operator);
    calculator.updateDisplay();
  });
});

// Add event listener for equals button
equalsButton.addEventListener('click', () => {
  calculator.compute();
  calculator.updateDisplay();
});

// Add event listener for clear button
clearButton.addEventListener('click', () => {
  calculator.clear();
  calculator.updateDisplay();
});

// Add event listener for delete button
deleteButton.addEventListener('click', () => {
  calculator.delete();
  calculator.updateDisplay();
});

// Add event listener for decimal button
decimalButton.addEventListener('click', () => {
  calculator.appendDecimal();
  calculator.updateDisplay();
});

// Keyboard support (optional enhancement)
document.addEventListener('keydown', (e) => {
  // Numbers
  if (e.key >= '0' && e.key <= '9') {
    calculator.appendNumber(e.key);
    calculator.updateDisplay();
  }
  
  // Operators
  if (e.key === '+' || e.key === '-') {
    calculator.chooseOperation(e.key);
    calculator.updateDisplay();
  }
  
  if (e.key === '*') {
    calculator.chooseOperation('×');
    calculator.updateDisplay();
  }
  
  if (e.key === '/') {
    e.preventDefault(); // Prevent browser's find feature
    calculator.chooseOperation('÷');
    calculator.updateDisplay();
  }
  
  // Equals
  if (e.key === 'Enter' || e.key === '=') {
    calculator.compute();
    calculator.updateDisplay();
  }
  
  // Clear
  if (e.key === 'Escape') {
    calculator.clear();
    calculator.updateDisplay();
  }
  
  // Delete/Backspace
  if (e.key === 'Backspace') {
    calculator.delete();
    calculator.updateDisplay();
  }
  
  // Decimal
  if (e.key === '.') {
    calculator.appendDecimal();
    calculator.updateDisplay();
  }
});

// Initialize display
calculator.updateDisplay();