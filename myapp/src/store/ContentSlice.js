import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  weatherData: [],
  favorites: JSON.parse(localStorage.getItem("favorites")) || [],
  unit: "C",
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    setWeatherData: (state, action) => {
      state.weatherData = action.payload;
    },
    addWeatherData: (state, action) => {
      state.weatherData.push(action.payload);
    },
    toggleFavorite: (state, action) => {
      const city = action.payload;
      if (state.favorites.includes(city)) {
        state.favorites = state.favorites.filter((c) => c !== city);
      } else {
        state.favorites.push(city);
      }
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
    toggleUnit: (state) => {
      state.unit = state.unit === "C" ? "F" : "C";
    },
  },
});

export const { setWeatherData, addWeatherData, toggleFavorite, toggleUnit } =
  weatherSlice.actions;
export default weatherSlice.reducer;
