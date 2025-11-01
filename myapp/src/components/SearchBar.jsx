import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/ContentSlice.js';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const { favorites } = useSelector((state) => state.weather);
  const dispatch = useDispatch();

  const API_KEY = '1956dc4a7ff24354a35130333250111';

  // Fetch autocomplete suggestions
  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    const res = await fetch(
      `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${value}`
    );
    const data = await res.json();
    setSuggestions(data);
  };

  return (
    <div className="d-flex flex-column align-items-center mb-4">
      <input
        type="text"
        value={query}
        placeholder="🔍 Search city..."
        className="form-control w-50"
        onChange={handleSearch}
      />
      <div className="list-group mt-2 w-50">
        {suggestions.map((city) => (
          <div
            key={city.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>
              {city.name}, {city.country}
            </span>
            <button
              className={`btn btn-sm ${
                favorites.includes(city.name)
                  ? 'btn-danger'
                  : 'btn-outline-primary'
              }`}
              onClick={() => dispatch(toggleFavorite(city.name))}
            >
              {favorites.includes(city.name) ? 'Remove' : 'Add'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
