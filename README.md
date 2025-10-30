# Basic Calculator - Experiment 9

A fully functional four-function calculator built with HTML, CSS, and JavaScript. This project demonstrates event handling, DOM manipulation, and core calculation logic.

## Features

- **Four Operations**: Addition (+), Subtraction (-), Multiplication (×), Division (÷)
- **Decimal Support**: Perform calculations with decimal numbers
- **Delete Function**: Remove the last entered digit using DEL button
- **Clear Function**: Reset the calculator with the C button
- **Error Handling**: Division by zero shows "Error" message
- **Real-time Display**: Shows both current input and previous operand with operator
- **Responsive Design**: Modern, clean interface with hover effects

## How to Use

1. **Enter Numbers**: Click number buttons (0-9) to input values
2. **Add Decimal**: Click the decimal point (.) for fractional numbers
3. **Select Operation**: Click an operator button (+, -, ×, ÷)
4. **Complete Calculation**: Click the equals (=) button to see the result
5. **Correct Mistakes**: Use DEL to remove the last digit
6. **Start Over**: Click C to clear and reset the calculator

## How to Run

### Option 1: Direct File Opening
1. Extract all files to a folder
2. Open `index.html` in your web browser
3. Start using the calculator immediately

### Option 2: Using a Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npm install -g http-server
http-server
```
Then open `http://localhost:8000` in your browser.

## Project Structure

```
.
├── index.html      # Calculator markup and structure
├── style.css       # Styling and layout
├── script.js       # Event handling and calculation logic
└── README.md       # This file
```

## Example Calculations

- **5 + 3 =** → 8
- **10 - 4 =** → 6
- **6 × 7 =** → 42
- **20 ÷ 4 =** → 5
- **3.5 + 2.5 =** → 6
- **5 ÷ 0 =** → Error

## Technical Details

- **HTML5**: Semantic markup with proper structure
- **CSS3**: Flexbox layout, smooth transitions, and hover effects
- **Vanilla JavaScript**: No dependencies required, pure ES6+ code
- **Event Listeners**: Click events on all calculator buttons
- **State Management**: Tracks previous operand, current operand, and operation

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Keyboard input support (numbers and operators)
- Calculation history display
- Theme switching (light/dark mode)
- Scientific calculator functions
- Keyboard shortcuts documentation
