import React, { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import WeatherChart from './WeatherChart';
import { useDispatch, useSelector } from 'react-redux';
import {
  setWeatherData,
  toggleFavorite,
  toggleUnit,
} from '../store/ContentSlice.js';

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [details, setDetails] = useState([]);

  const dispatch = useDispatch();
  const { weatherData, favorites, unit } = useSelector((state) => state.weather);

  const API_KEY = '1956dc4a7ff24354a35130333250111';

  const indianCities = [
    'Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune',
    'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore',
    'Bhopal', 'Patna', 'Vadodara', 'Coimbatore', 'Visakhapatnam', 'Thiruvananthapuram'
  ];

  // 🌡 Toggle Unit (dispatch redux)
  const changeTemp = () => {
    dispatch(toggleUnit());
  };

  // 🌤 Fetch Current Weather for All Cities
  const fetchData = async () => {
    const allCities = [];
    for (const city of indianCities) {
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );
      const cityData = await res.json();
      allCities.push(cityData);
    }
    setData(allCities);
    dispatch(setWeatherData(allCities));
  };

  // 📅 Fetch Forecasts for All Cities
  const fetchForecastData = async () => {
    const allForecast = [];
    for (const city of indianCities) {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7&aqi=yes&alerts=yes`
      );
      const forecast = await res.json();
      allForecast.push(forecast);
    }
    setDetails(allForecast);
  };

  useEffect(() => {
    fetchData();
    fetchForecastData();

    const interval = setInterval(fetchForecastData, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // 🔍 Handle Search City
  const handleCitySelect = async (city) => {
    const res = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
    );
    const cityData = await res.json();
    dispatch(setWeatherData([...weatherData, cityData]));
  };

  return (
    <>
      <div className="text-center my-3">
        <h2> Welcome to the Weather Dashboard</h2>
        
        <button className="btn btn-info my-2" onClick={changeTemp}>
          Switch to {unit === 'C' ? 'Fahrenheit' : 'Celsius'}
        </button>
      </div>

      <div className="container">
        <SearchBar onCitySelect={handleCitySelect} />

        <h3 className="mt-4"> Favorite Cities</h3>
        <div className="d-flex flex-wrap gap-3">
          {favorites.map((city) => (
            <div key={city} className="card p-2 shadow-sm" style={{ width: '12rem' }}>
              <span>{city}</span>
              <button
                className="btn btn-outline-danger btn-sm mt-2"
                onClick={() => dispatch(toggleFavorite(city))}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        
        
      </div>

      
      <div className="container ">
        <h3 style={{margin:"2rem 0rem"}}>All Indian Cities</h3>
        <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}  className="d-flex flex-wrap gap-3">
          {data.map((ele, index) => (
            <div
              className="card p-2 border-primary shadow-sm"
              style={{ width: '12rem',height: '22rem' }}
              key={index}
            >
              <h5>{ele.location.name}</h5>
              <p>
                Temp: {unit === 'C' ? ele.current.feelslike_c : ele.current.feelslike_f}
                °{unit}
              </p>
              <img style={{width:"70%",marginLeft:"1rem"}} src={ele.current.condition.icon} alt="" />
              <ul className="list-unstyled mt-2">
                <li>Humidity: {ele.current.humidity}</li>
                <li>Wind: {ele.current.gust_kph} kph</li>
              </ul>

              <button
                className="btn btn-success btn-sm mt-2"
                data-bs-toggle="modal"
                data-bs-target={`#modal-${index}`}
              >
                More Info
              </button>

              {/* Modal for Details */}
              <div
                className="modal fade"
                id={`modal-${index}`}
                tabIndex="-1"
                aria-labelledby={`modalLabel-${index}`}
                aria-hidden="true"
              >
                <div className="modal-dialog modal-lg">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title" id={`modalLabel-${index}`}>
                        {ele.location.name} - Detailed Forecast
                      </h5>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                      ></button>
                    </div>

                    <div className="modal-body">
                      {details.map((item) => {
                        if (item.location.name === ele.location.name) {
                          return (
                            <div key={item.location.name}>
                              <h4>7-Day Forecast</h4>
                              <div style={{ height: '20rem', overflowY: 'scroll' }}>
                                {item.forecast.forecastday.map((day, i) => (
                                  <div
                                    key={i}
                                    className="border p-2 mb-2 rounded bg-light"
                                  >
                                    <div>Date: {day.date}</div>
                                    <div>Max Temp: {day.day.maxtemp_c} °{unit}</div>
                                    <div>Min Temp: {day.day.mintemp_c} °{unit}</div>
                                    <div>Condition: {day.day.condition.text}</div>
                                    <img src={day.day.condition.icon} alt="" />
                                  </div>
                                ))}
                              </div>

                              <h4 className="mt-4">Hourly Forecast</h4>
                              <div style={{ height: '20rem', overflowY: 'scroll' }}>
                                {item.forecast.forecastday[0].hour.map((hr, j) => (
                                  <div
                                    key={j}
                                    className="border p-2 mb-2 rounded bg-white"
                                  >
                                    <div>Time: {hr.time}</div>
                                    <div>Temp: {hr.temp_c} °{unit}</div>
                                    <div>{hr.condition.text}</div>
                                    <img src={hr.condition.icon} alt="" />
                                  </div>
                                ))}
                              </div>

                              <h4 className="mt-4">📊 Weather Chart</h4>
                              <WeatherChart forecastData={item} />
                            </div>
                          );
                        }
                        return null;
                      })}
                    </div>

                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        data-bs-dismiss="modal"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
