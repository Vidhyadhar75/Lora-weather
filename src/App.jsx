import { useEffect, useMemo, useState } from "react";
import SensorCard from "./SensorCard";
import "./App.css";

const WS_URL = "wss://lora-backed.onrender.com";

const weatherConfig = [
  { key: "temp", title: "Temperature", unit: "°C", tone: "warm" },
  { key: "humidity", title: "Humidity", unit: "%", tone: "cool" },
  { key: "pressure", title: "Pressure", unit: "hPa", tone: "neutral" },
  { key: "wind_speed", title: "Wind Speed", unit: "m/s", tone: "wind" },
  { key: "wind_dir", title: "Wind Direction", unit: "°", tone: "wind" },
  { key: "rain", title: "Rainfall", unit: "mm", tone: "rain" },
];

function App() {
  const [weather, setWeather] = useState({});
  const [status, setStatus] = useState("connecting");
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => setStatus("connected");
    ws.onclose = () => setStatus("disconnected");
    ws.onerror = () => setStatus("error");

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === "all") setWeather(msg.data.weather || {});
        if (msg.type === "weather") setWeather(msg.data || {});
        setLastUpdated(new Date());
      } catch {
        // ignore malformed payloads
      }
    };

    return () => ws.close();
  }, []);

  const snapshot = useMemo(() => {
    const temp = Number(weather.temp?.value);
    const humidity = Number(weather.humidity?.value);
    const wind = Number(weather.wind_speed?.value);

    return {
      temp: Number.isNaN(temp) ? "--" : `${temp.toFixed(1)}°C`,
      humidity: Number.isNaN(humidity) ? "--" : `${humidity.toFixed(0)}%`,
      wind: Number.isNaN(wind) ? "--" : `${wind.toFixed(1)} m/s`,
    };
  }, [weather]);

  return (
    <main className="weather-page">
      <section className="weather-shell">
        <header className="weather-header">
          <p className="eyebrow">LIVE WEATHER TELEMETRY</p>
          <h1>Weather Quality Dashboard</h1>
          <p className="subtitle">Real-time climate feed from LoRa-backed WebSocket stream</p>
          <div className="meta-row">
            <span className={`status-pill ${status}`}>{status.toUpperCase()}</span>
            <span>Last update: {lastUpdated ? lastUpdated.toLocaleString() : "Waiting for first packet"}</span>
          </div>
        </header>

        <section className="weather-hero">
          <article>
            <h2>Current Conditions</h2>
            <div className="hero-stats">
              <div><label>Temperature</label><strong>{snapshot.temp}</strong></div>
              <div><label>Humidity</label><strong>{snapshot.humidity}</strong></div>
              <div><label>Wind</label><strong>{snapshot.wind}</strong></div>
            </div>
          </article>
          <aside>
            <h3>Data Source</h3>
            <p className="endpoint">{WS_URL}</p>
            <p>Auto-updates as weather packets arrive.</p>
          </aside>
        </section>

        <section className="sensor-grid">
          {weatherConfig.map((sensor) => (
            <SensorCard
              key={sensor.key}
              title={sensor.title}
              value={weather[sensor.key]?.value}
              unit={sensor.unit}
              tone={sensor.tone}
            />
          ))}
        </section>
      </section>
    </main>
  );
}

export default App;
