import { useState, useEffect } from "react";
import axios from "axios";
import { from } from "rxjs";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import "./App.css";

const API_KEY = import.meta.env.VITE_WEATHER_KEY;

function App() {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError("");

    const request = axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: { q: city, appid: API_KEY, units: "metric" },
    });

    const weather$ = from(request);

    const subscription = weather$.subscribe({
      next: (response) => {
        setWeather(response.data);
        setLoading(false);
      },
      error: () => {
        setError("City not found. Please try again.");
        setWeather(null);
        setLoading(false);
      },
    });

    return () => subscription.unsubscribe();
  }, [city]);

  const theme = weather ? weather.weather[0].main.toLowerCase() : "default";

  return (
      <div className={`app ${theme}`}>
        <h1>Weather <span>Forecast</span></h1>
        <SearchBar onSearch={setCity} />

        {loading && <p className="message">Loading...</p>}
        {error && <p className="message">{error}</p>}

        {weather && !loading && (
            <div className="container">
              <WeatherCard weather={weather} />
              <WeatherDetails weather={weather} />
            </div>
        )}
      </div>
  );
}

export default App;