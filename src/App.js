/* import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}
 */
//export default App;
import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "812599d6ec134b02163e6efab61c193a"; // استبدله بمفتاحك من OpenWeather

  const getWeather = async () => {
    if (!city) return;
    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod === "404") {
        setError("❌ المدينة غير موجودة");
        setWeather(null);
        return;
      }

      setWeather(data);
    } catch (err) {
      setError("حدث خطأ أثناء جلب البيانات");
    }
  };

  return (
    <div className="app">
      <h1>🌤️ تطبيق الطقس</h1>

      <div className="search">
        <input
          type="text"
          placeholder="أدخل اسم المدينة..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>عرض الطقس</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;
