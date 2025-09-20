import React, { useState } from 'react';
import './Counter.css';

function Counter() {
  // State hooks for counter and names
  const [count, setCount] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');

  // Counter functions
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  const decrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  const incrementFive = () => {
    setCount(prevCount => prevCount + 5);
  };

  const reset = () => {
    setCount(0);
  };

  // Input handlers
  const handleFirstNameChange = (e) => {
    setFirstName(e.target.value);
  };

  const handleSurnameChange = (e) => {
    setSurname(e.target.value);
  };

  return (
    <div className="counter-container">
      <h1>Counter App</h1>
      
      <div className="counter-display">
        <h2>{count}</h2>
      </div>
      
      <div className="counter-buttons">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={incrementFive}>Increment Five</button>
        <button onClick={reset}>Reset</button>
      </div>

      <div className="name-section">
        <h3>Name Display</h3>
        
        <div className="input-group">
          <input 
            type="text" 
            value={firstName} 
            onChange={handleFirstNameChange}
            placeholder="First Name" 
          />
          <input 
            type="text" 
            value={surname} 
            onChange={handleSurnameChange}
            placeholder="Surname" 
          />
        </div>
        
        <div className="name-display">
          {(firstName || surname) && (
            <p> {firstName} {surname}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Counter;