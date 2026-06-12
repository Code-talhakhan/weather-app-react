import React from 'react';
import moment from 'moment';
import { 
  Thermometer, 
  MapPin, 
  Sunrise, 
  Sunset, 
  Wind, 
  ArrowDown, 
  ArrowUp, 
  Droplets, 
  Gauge 
} from 'lucide-react';
import './style.css';

const WeatherCard = ({ data }) => {
  const current = data.list[0];
  const currentTemp = Math.round(current.main.temp);
  const feelsLike = Math.round(current.main.feels_like);
  const tempMax = Math.round(current.main.temp_max);
  const tempMin = Math.round(current.main.temp_min);

  return (
    <div className="weather-card">
      <div className="card-main-panel">
        <div className="location-block">
          <MapPin size={20} className="geo-icon" />
          <div className="location-info">
            <h2>{data.city.name}</h2>
            <span>{data.city.country}</span>
          </div>
        </div>

        <div className="hero-temp-display">
          <div className="visual-weather-element">
            <div className="sun-glow"></div>
          </div>
          <div className="numeric-degrees">
            <h1>{currentTemp}°</h1>
          </div>
        </div>
      </div>

      <div className="weather-details-grid">
        <div className="detail-pill">
          <div className="pill-icon-holder accent-sun">
            <Thermometer size={20} />
          </div>
          <div className="pill-meta">
            <p>Feels Like</p>
            <h3>{feelsLike}°C</h3>
          </div>
        </div>

        <div className="detail-pill">
          <div className="pill-icon-holder accent-orange">
            <ArrowUp size={20} />
          </div>
          <div className="pill-meta">
            <p>High Temp</p>
            <h3>{tempMax}°C</h3>
          </div>
        </div>

        <div className="detail-pill">
          <div className="pill-icon-holder accent-blue">
            <ArrowDown size={20} />
          </div>
          <div className="pill-meta">
            <p>Low Temp</p>
            <h3>{tempMin}°C</h3>
          </div>
        </div>

        <div className="detail-pill">
          <div className="pill-icon-holder accent-blue">
            <Droplets size={20} />
          </div>
          <div className="pill-meta">
            <p>Humidity</p>
            <h3>{current.main.humidity}%</h3>
          </div>
        </div>

        <div className="detail-pill">
          <div className="pill-icon-holder accent-sun">
            <Gauge size={20} />
          </div>
          <div className="pill-meta">
            <p>Pressure</p>
            <h3>{current.main.pressure} hPa</h3>
          </div>
        </div>

        <div className="detail-pill">
          <div className="pill-icon-holder accent-orange">
            <Wind size={20} />
          </div>
          <div className="pill-meta">
            <p>Wind Speed</p>
            <h3>{current.wind.speed} m/s</h3>
          </div>
        </div>

        <div className="detail-pill">
          <div className="pill-icon-holder accent-sun">
            <Sunrise size={20} />
          </div>
          <div className="pill-meta">
            <p>Sunrise</p>
            <h3>{moment.unix(data.city.sunrise).format("hh:mm A")}</h3>
          </div>
        </div>

        <div className="detail-pill">
          <div className="pill-icon-holder accent-orange">
            <Sunset size={20} />
          </div>
          <div className="pill-meta">
            <p>Sunset</p>
            <h3>{moment.unix(data.city.sunset).format("hh:mm A")}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;