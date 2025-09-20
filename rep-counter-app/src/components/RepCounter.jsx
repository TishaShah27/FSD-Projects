
import React, { useState, useEffect } from 'react';
import './RepCounter.css';

function RepCounter() {
  const [count, setCount] = useState(0);
  const [exercise, setExercise] = useState('Exercise');
  
  // Load saved count from localStorage on component mount
  useEffect(() => {
    const savedCount = localStorage.getItem('repCount');
    const savedExercise = localStorage.getItem('exerciseName');
    
    if (savedCount !== null) {
      setCount(parseInt(savedCount, 10));
    }
    
    if (savedExercise !== null) {
      setExercise(savedExercise);
    }
  }, []);
  
  // Save count to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('repCount', count.toString());
  }, [count]);
  
  // Save exercise name to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('exerciseName', exercise);
  }, [exercise]);

  // Increment the counter with animation
  const incrementCount = () => {
    setCount(prevCount => prevCount + 1);
    
    // Create animation effect when incrementing
    const countDisplay = document.querySelector('.count-display');
    const floatingNumber = document.createElement('div');
    floatingNumber.className = 'count-up';
    floatingNumber.textContent = '+1';
    countDisplay.appendChild(floatingNumber);
    
    // Remove the element after animation completes
    setTimeout(() => {
      countDisplay.removeChild(floatingNumber);
    }, 1000);
  };
  
  // Decrement the counter, but don't go below 0
  const decrementCount = () => {
    setCount(prevCount => Math.max(0, prevCount - 1));
  };
  
  // Reset the counter to 0
  const resetCount = () => {
    setCount(0);
  };
  
  // Handle exercise name change
  const handleExerciseChange = (e) => {
    setExercise(e.target.value);
  };

  return (
    <div className="rep-counter">
      <h1>Gym Rep Counter</h1>
      
      <div className="exercise-input">
        <input
          type="text"
          value={exercise}
          onChange={handleExerciseChange}
          placeholder="Exercise name"
        />
      </div>
      
      <div className="count-display">
        <span>{count}</span>
        <p>reps</p>
      </div>
      
      <div className="controls">
        <button className="decrement" onClick={decrementCount}>-</button>
        <button className="increment" onClick={incrementCount}>+</button>
      </div>
      
      <button className="reset" onClick={resetCount}>Reset</button>
    </div>
  );
}

export default RepCounter;