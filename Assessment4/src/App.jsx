import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export default function App() {
  const [city, setCity] = useState("Valsad"); // default city (you can change)
  const [query, setQuery] = useState("Valsad");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (cityName) => {
    const name = cityName.trim();
    if (!name) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      // 1) Geocoding: city -> latitude/longitude
      const geoRes = await fetch(`${GEO_URL}?name=${encodeURIComponent(name)}&count=1`);
      if (!geoRes.ok) throw new Error("Failed to fetch city location.");
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setWeather(null);
        setError("City not found. Please check spelling and try again.");
        return;
      }

      const { latitude, longitude, name: foundName, country, admin1 } = geoData.results[0];

      // 2) Weather: lat/lon -> current weather
      const weatherRes = await fetch(
        `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
      );
      if (!weatherRes.ok) throw new Error("Failed to fetch weather data.");

      const wData = await weatherRes.json();
      const current = wData.current;

      setWeather({
        place: `${foundName}${admin1 ? ", " + admin1 : ""}, ${country}`,
        temp: current.temperature_2m,
        feels: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
        code: current.weather_code,
        time: current.time,
        unitTemp: "°C",
        unitWind: "km/h",
      });

      setCity(foundName);
    } catch (err) {
      setWeather(null);
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Load initial city
  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSearch = () => fetchWeather(query);

  return (
    <div className="app">
      <div className="bg-orb one" />
      <div className="bg-orb two" />

      <header className="top container">
        <div>
          <h1 className="title">
            Weather<span className="grad">Now</span>
          </h1>
          <p className="subtitle">Search a city to view real-time weather (API + async/await).</p>
        </div>
      </header>

      <main className="container">
        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={onSearch}
          loading={loading}
        />

        {loading ? (
          <div className="state card">
            <div className="spinner" />
            <p className="muted">Fetching live weather…</p>
          </div>
        ) : error ? (
          <div className="state card error">
            <p className="err-title">⚠️ {error}</p>
            <p className="muted">Tip: Try “Mumbai”, “Delhi”, “London”, “New York”.</p>
          </div>
        ) : weather ? (
          <WeatherCard weather={weather} />
        ) : (
          <div className="state card">
            <p className="muted">Search for a city to see weather.</p>
          </div>
        )}
      </main>

      <footer className="footer container">
        <p className="muted">
          Data from Open-Meteo (Geocoding + Forecast). UI-only, no backend.
        </p>
      </footer>
    </div>
  );
}