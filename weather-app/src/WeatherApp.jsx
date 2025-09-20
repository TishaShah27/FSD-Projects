import React, { useState } from 'react';
import './WeatherApp.css';

function WeatherApp() {
  const [city, setCity] = useState('');
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [error, setError] = useState('');

  // Hardcoded weather data for specific cities
  const weatherData = {
    'new york': { temp: 20, condition: 'Cloudy', humidity: 60, wind: 15 },
    'london': { temp: 15, condition: 'Rainy', humidity: 80, wind: 10 },
    'tokyo': { temp: 25, condition: 'Sunny', humidity: 50, wind: 8 },
    'paris': { temp: 18, condition: 'Partly Cloudy', humidity: 65, wind: 12 },
    'sydney': { temp: 28, condition: 'Sunny', humidity: 45, wind: 20 },
    'mumbai': { temp: 32, condition: 'Hot', humidity: 75, wind: 5 },
  };

  const handleInputChange = (e) => {
    setCity(e.target.value);
  };

  const fetchWeather = () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      setWeatherInfo(null);
      return;
    }

    // Convert to lowercase for case-insensitive matching
    const cityLower = city.toLowerCase();

    if (weatherData[cityLower]) {
      setWeatherInfo(weatherData[cityLower]);
      setError('');
    } else {
      setWeatherInfo(null);
      setError('City not found. Please try another city.');
    }
  };

  return (
    <div className="weather-app">
      <h1>Weather App</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={handleInputChange}
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>
      
      {error && <div className="error-message">{error}</div>}
      
      {weatherInfo && (
        <div className="weather-display">
          <h2>{city.toUpperCase()}</h2>
          <div className="weather-details">
            <div className="weather-item">
              <span className="label">Temperature:</span>
              <span className="value">{weatherInfo.temp}°C</span>
            </div>
            <div className="weather-item">
              <span className="label">Condition:</span>
              <span className="value">{weatherInfo.condition}</span>
            </div>
            <div className="weather-item">
              <span className="label">Humidity:</span>
              <span className="value">{weatherInfo.humidity}%</span>
            </div>
            <div className="weather-item">
              <span className="label">Wind:</span>
              <span className="value">{weatherInfo.wind} km/h</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;