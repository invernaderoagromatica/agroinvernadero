import React, { useState, useEffect } from 'react';
import WeatherCard from './WeatherCard';
import './App.css';
import { WiHumidity, WiSolarEclipse, WiRaindrop, WiDaySunny, WiBarometer } from 'react-icons/wi';
import coyoteImage from './assets/coyote.jpg';


function App() {
  const API_KEY = '0f7360715adaa59c7031087d87d25f4c'; // API key generada desde OpenWeather

  const [humidityData, setHumidityData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('Cajititlán, MX'); // Ciudad donde se medira la humedad :D 

  useEffect(() => {
    const fetchHumidityData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Construye la URL de la API para obtener datos del clima (incluida la humedad)
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
          // Si la respuesta no es 200 OK, es un error HTTP (ej. ciudad no encontrada, API key inválida)
          throw new Error(`Error HTTP: ${response.status} - ${response.statusText || 'Ciudad no encontrada'}. Verifica la ciudad y tu API Key.`);
        }
        
        const data = await response.json();
        setHumidityData(data.main.humidity); 
      } catch (err) {
        console.error("Error al obtener la humedad:", err);
        setError(err.message || "No se pudo cargar la información de humedad.");
      } finally {
        setLoading(false);
      }
    };

    // Solo ejecuta la petición si tenemos una ciudad y una API_KEY no vacía
    // Ya no comparamos con el valor de la API_KEY directamente en esta condición,
    // simplemente verificamos que exista. Los errores de API Key inválida los detectará la API misma.
    if (city && API_KEY) { // Aseguramos que 'city' y 'API_KEY' tengan un valor
      fetchHumidityData();
    } else {
      // Si la API_KEY está vacía o la ciudad no está definida, mostramos un error genérico
      setError("Por favor, asegúrate de que la ciudad y la API Key estén configuradas.");
      setLoading(false);
    }
  }, [city, API_KEY]); // El efecto se vuelve a ejecutar si la ciudad o la API_KEY cambian


  // --- Renderizado del componente ---
  
  if (loading) {
    return (
      <div className="app-wrapper" style={{ backgroundImage: `url(${coyoteImage})` }}>
        <div className="background-overlay" />
        <div className="card-container">
          <p>Cargando humedad...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-wrapper" style={{ backgroundImage: `url(${coyoteImage})` }}>
        <div className="background-overlay" />
        <div className="card-container">
          <p style={{ color: 'red' }}>Error al cargar humedad: {error}</p>
          {/* El mensaje genérico ahora es más informativo */}
          <p>Asegúrate de que la ciudad sea correcta y tu API Key de OpenWeatherMap sea válida y esté activa.</p>
        </div>
      </div>
    );
  }

  const humidityFromAPI = humidityData !== null ? humidityData : 'N/A';

// Codigo de referencia a node.js
  const fetchESP32Data = useCallback(async () => {
  try {
    // URL del servior de Render
    const response = await fetch(`https://tu-app-node.com/api/sensors`);
    if (response.ok) {
      const data = await response.json();
      setSensorData(data);
    }
  } catch (err) {
    console.error("Error consultando servidor Node:", err);
  }
}, []);

// llamada de los modulos 
  return (
    <div className="app-wrapper" style={{ backgroundImage: `url(${coyoteImage})` }}>
      <div className="background-overlay" />
      <div className="card-container">
        <WeatherCard icon={WiBarometer} label="Temperatura" value={28} unit="°C" /> 
        <WeatherCard icon={WiHumidity} label="Humedad general" value={humidityFromAPI} unit="%" />
        <WeatherCard icon={WiRaindrop} label="Humedad Tierra" value={45} unit="%" />
        <WeatherCard icon={WiSolarEclipse} label="Luminosidad" value={600} unit=" lx" />
      </div>
    </div>
  );
}

export default App;