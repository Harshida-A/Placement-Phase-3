import React, { useEffect, useState } from "react";

export default function Weather() {
  const [city, setCity] = useState("Chennai");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const apiKey = "cfd80a23e3410ada73561a0d18d51ab5"; 
  useEffect(() => {
    fetchWeather();
    // eslint-disable-next-line
  }, []);

  const fetchWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
        return;
      }

      setWeather(data);
      setError("");
    } catch {
      setError("Network error");
      setWeather(null);
    }
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "2rem auto",
        padding: "2rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        borderRadius: "8px",
        background: "#f4f6fb",
        fontFamily: "Roboto, sans-serif"
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333" }}>Weather App</h1>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", justifyContent: "center" }}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            flex: 1,
            padding: "0.5rem",
            borderRadius: "4px",
            border: "1px solid #bbb"
          }}
          placeholder="Enter city name"
        />
        <button
          onClick={fetchWeather}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "4px",
            border: "none",
            background: "#1976d2",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Search
        </button>
      </div>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      {weather && (
        <div style={{ textAlign: "center" }}>
          <h2 style={{ margin: "0.5rem 0" }}>{weather.name}</h2>
          <p style={{ fontSize: "1.3rem", fontWeight: "bold" }}>
            {weather.main.temp} °C
          </p>
          <p style={{ textTransform: "capitalize", color: "#1976d2" }}>
            {weather.weather[0].description}
          </p>
        </div>
      )}
    </div>
  );
}
