import React, { useState, useEffect } from 'react';
import './Welcome.css';

function Welcome() {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    // Set up the interval to update time every second
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    // Clean up the interval when component unmounts
    return () => clearInterval(intervalId);
  }, []); // Empty dependency array means this effect runs once on mount
  
  // Format the date and time
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h1>Welcome!</h1>
        <div className="date-display">
          <p>Today is:</p>
          <h2>{formatDate(currentTime)}</h2>
        </div>
        <div className="time-display">
          <p>Current time:</p>
          <h2>{formatTime(currentTime)}</h2>
        </div>
      </div>
    </div>
  );
}

export default Welcome;