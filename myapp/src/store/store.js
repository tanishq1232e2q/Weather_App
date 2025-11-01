import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "./ContentSlice.js";
const store = configureStore({
  reducer: { // reducer handles state changes and events
    weather: weatherReducer, // add all slices 
  },
});

export default store;