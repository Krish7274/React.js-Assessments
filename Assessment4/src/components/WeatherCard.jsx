const codeToText = (code) => {
  // Simple mapping (good enough for UI)
  if (code === 0) return { text: "Clear sky", icon: "☀️" };
  if ([1, 2, 3].includes(code)) return { text: "Partly cloudy", icon: "⛅" };
  if ([45, 48].includes(code)) return { text: "Fog", icon: "🌫️" };
  if ([51, 53, 55, 56, 57].includes(code)) return { text: "Drizzle", icon: "🌦️" };
  if ([61, 63, 65, 66, 67].includes(code)) return { text: "Rain", icon: "🌧️" };
  if ([71, 73, 75, 77].includes(code)) return { text: "Snow", icon: "❄️" };
  if ([80, 81, 82].includes(code)) return { text: "Showers", icon: "🌧️" };
  if ([95, 96, 99].includes(code)) return { text: "Thunderstorm", icon: "⛈️" };
  return { text: "Weather", icon: "🌡️" };
};

export default function WeatherCard({ weather }) {
  const { text, icon } = codeToText(weather.code);

  return (
    <section className="weather card">
      <div className="weather-head">
        <div>
          <p className="pill">Current Weather</p>
          <h2 className="place">{weather.place}</h2>
          <p className="muted small">Updated: {new Date(weather.time).toLocaleString()}</p>
        </div>

        <div className="wx">
          <div className="wx-ico" aria-hidden="true">{icon}</div>
          <div>
            <p className="wx-text">{text}</p>
            <p className="temp">
              {Math.round(weather.temp)}{weather.unitTemp}
            </p>
          </div>
        </div>
      </div>

      <div className="metrics">
        <div className="metric">
          <p className="k">Feels Like</p>
          <p className="v">{Math.round(weather.feels)}{weather.unitTemp}</p>
        </div>
        <div className="metric">
          <p className="k">Humidity</p>
          <p className="v">{weather.humidity}%</p>
        </div>
        <div className="metric">
          <p className="k">Wind</p>
          <p className="v">{Math.round(weather.wind)} {weather.unitWind}</p>
        </div>
      </div>
    </section>
  );
}