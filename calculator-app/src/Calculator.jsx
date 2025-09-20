import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
  // State to track the current display value and expression
  const [display, setDisplay] = useState('0');
  // State to track the expression to be calculated
  const [expression, setExpression] = useState('');
  // State to track if we need to clear display on next input
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

  // Function to handle number clicks
  const handleNumberClick = (number) => {
    if (display === '0' || waitingForSecondNumber) {
      setDisplay(number);
      setExpression(expression + number);
      setWaitingForSecondNumber(false);
    } else {
      setDisplay(display + number);
      setExpression(expression + number);
    }
  };

  // Function to handle decimal point
  const handleDecimalClick = () => {
    if (waitingForSecondNumber) {
      setDisplay('0.');
      setExpression(expression + '0.');
      setWaitingForSecondNumber(false);
      return;
    }

    if (!display.includes('.')) {
      setDisplay(display + '.');
      setExpression(expression + '.');
    }
  };

  // Function to handle operation selection
  const handleOperationClick = (op) => {
    setExpression(expression + ' ' + op + ' ');
    setDisplay('0');
    setWaitingForSecondNumber(true);
  };

  // Function to handle equals button
  const handleEqualsClick = () => {
    try {
      // Replace × with * and ÷ with / for evaluation
      let evalExpression = expression.replace(/×/g, '*').replace(/÷/g, '/');
      const result = eval(evalExpression);
      
      setDisplay(String(result));
      // Show expression with result
      setExpression('(-) ' + evalExpression + '=' + result);
      setWaitingForSecondNumber(true);
    } catch (error) {
      setDisplay('Error');
      setWaitingForSecondNumber(true);
    }
  };

  // Function to delete the last character
  const handleDeleteClick = () => {
    if (display.length === 1) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
    
    if (expression.length > 0) {
      setExpression(expression.slice(0, -1));
    }
  };

  // Function to clear the calculator
  const handleClearClick = () => {
    setDisplay('0');
    setExpression('');
    setWaitingForSecondNumber(false);
  };

  return (
    <div className="calculator">
      <div className="calculator-display">
        <div className="expression">{expression}</div>
        <div className="current-value">{display}</div>
      </div>
      
      {/* Operator row */}
      <div className="operator-row">
        <button onClick={() => handleOperationClick('/')}>/</button>
        <button onClick={() => handleOperationClick('*')}>*</button>
        <button onClick={() => handleOperationClick('+')}>+</button>
        <button onClick={() => handleOperationClick('-')}>-</button>
        <button onClick={handleDeleteClick}>DEL</button>
      </div>
      
      {/* Number pad */}
      <div className="number-pad">
        <button onClick={() => handleNumberClick('1')}>1</button>
        <button onClick={() => handleNumberClick('2')}>2</button>
        <button onClick={() => handleNumberClick('3')}>3</button>
        <button onClick={() => handleNumberClick('4')}>4</button>
        <button onClick={() => handleNumberClick('5')}>5</button>
        <button onClick={() => handleNumberClick('6')}>6</button>
        <button onClick={() => handleNumberClick('7')}>7</button>
        <button onClick={() => handleNumberClick('8')}>8</button>
        <button onClick={() => handleNumberClick('9')}>9</button>
        <button onClick={() => handleNumberClick('0')}>0</button>
        <button onClick={handleDecimalClick}>.</button>
        <button onClick={handleEqualsClick}>=</button>
      </div>
    </div>
  );
}

export default Calculator;