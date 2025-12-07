import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ icon: Icon, label, value, unit }) => {
  return (
    <div className="weather-card">
      <Icon className="weather-icon" />
      <p className="label">{label}</p>
      <p className="value">{value}{unit}</p>
    </div>
  );
};

export default WeatherCard;