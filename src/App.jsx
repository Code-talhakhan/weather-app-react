import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { Search, MapPin, CloudSun } from 'lucide-react';
import WeatherCard from "./Components/WeatherCard";
import "./App.css";

const App = () => {
  const inputRef = useRef();
  const [weather, set_weather] = useState([]);

  useEffect(() => {
    getWeatherFromLocation();
  }, []);

  const getWeatherFromLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (location) => {
        const latitude = location.coords.latitude;
        const longitude = location.coords.longitude;

        try {
          const apiKey = "a3f338eb00c448a728f0699e0d07c6a1";
          const resp = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`);
          set_weather([resp.data, ...weather]);
        } catch (error) {
          console.error(error);
        }
      });
    }
  };

  const get_weather_from_city_name = async (event) => {
    event.preventDefault();

    if (!inputRef.current.value) return;

    try {
      const apiKey = "a3f338eb00c448a728f0699e0d07c6a1";
      const resp = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${inputRef.current.value}&appid=${apiKey}&units=metric`);
      set_weather([resp.data, ...weather]);
      inputRef.current.value = "";
    } catch (error) {
      console.error(error);
    }
  };

 return (
    <div className="app-container">
      <header className="app-header">
        <div className="branding">
          <div className="logo-icon">
            <CloudSun size={24} color="#ffffff" strokeWidth={2.5} />
          </div>
          <h1>Weather Sky</h1>
        </div>
        
        <form className="search-bar" onSubmit={get_weather_from_city_name}>
          <div className="input-wrapper">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Enter city name..." 
              ref={inputRef} 
              required 
            />
          </div>
          <button type="submit">Get Weather</button>
        </form>
      </header>

      <main className="weather-display-area">
  {weather.map((singleData) => (
    
    <WeatherCard key={singleData.city.id} data={singleData} />
  ))}
</main>
    </div>
  );
};

export default App;