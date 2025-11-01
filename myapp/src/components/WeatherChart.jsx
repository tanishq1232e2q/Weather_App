// WeatherChart.js
import React, { useState } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

export default function WeatherChart({ forecastData, type }) {
  const [range, setRange] = useState("daily"); // daily or hourly

  if (!forecastData) return <p>Loading chart...</p>;

  let chartData = [];

  if (range === "daily") {
    chartData = forecastData.forecast.forecastday.map((day) => ({
      date: day.date,
      temp: day.day.avgtemp_c,
      precip: day.day.totalprecip_mm,
      wind: day.day.maxwind_kph,
    }));
  } else {
    // Hourly data for first day
    chartData = forecastData.forecast.forecastday[0].hour.map((hour) => ({
      date: hour.time.split(" ")[1],
      temp: hour.temp_c,
      precip: hour.precip_mm,
      wind: hour.wind_kph,
    }));
  }

  return (
    <div style={{ width: "100%", height: 400, marginTop: "1rem" }}>
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <button
          onClick={() => setRange("daily")}
          style={{
            padding: "5px 10px",
            background: range === "daily" ? "#0078D4" : "#eee",
            color: range === "daily" ? "white" : "black",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Daily
        </button>
        <button
          onClick={() => setRange("hourly")}
          style={{
            padding: "5px 10px",
            background: range === "hourly" ? "#0078D4" : "#eee",
            color: range === "hourly" ? "white" : "black",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Hourly
        </button>
      </div>

      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Line
            type="monotone"
            dataKey="temp"
            stroke="#ff7300"
            activeDot={{ r: 8 }}
            name="Temperature (°C)"
          />
          <Line
            type="monotone"
            dataKey="precip"
            stroke="#00aaff"
            name="Precipitation (mm)"
          />
          <Line
            type="monotone"
            dataKey="wind"
            stroke="#8884d8"
            name="Wind Speed (kph)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
