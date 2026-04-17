import { useState } from 'react';
import axios from 'axios';

const API_KEY = 'd2fb3402b44c0a95296868aff5404f00';
const CURRENT_WEATHER_API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const UNITS = 'metric';

function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmedCity = city.trim();

    if (!trimmedCity) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }

    if (API_KEY === 'PASTE_YOUR_OPENWEATHER_API_KEY_HERE') {
      setError('Please add your OpenWeather API key in weather.jsx first.');
      setWeather(null);
      return;
    }

    setLoading(true);
    setError('');

    const weatherUrl = `${CURRENT_WEATHER_API_BASE_URL}?q=${encodeURIComponent(trimmedCity)}&units=${UNITS}&appid=${API_KEY}`;

    axios
      .get(weatherUrl)
      .then((weatherResponse) => {
        setWeather({
          locationName: `${weatherResponse.data.name}, ${weatherResponse.data.sys?.country ?? ''}`.trim(),
          current: {
            temp: weatherResponse.data.main?.temp,
            feels_like: weatherResponse.data.main?.feels_like,
            humidity: weatherResponse.data.main?.humidity,
            pressure: weatherResponse.data.main?.pressure,
            wind_speed: weatherResponse.data.wind?.speed,
            weather: weatherResponse.data.weather,
          },
        });
      })
      .catch((requestError) => {
        setWeather(null);
        if (requestError.response?.status === 404) {
          setError('City not found. Check spelling and try again.');
        } else if (requestError.response?.status === 401) {
          setError('API key is invalid. Check your key and ensure it is activated.');
        } else {
          setError('Unable to fetch weather data right now. Please try again.');
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const highlightMetrics = weather
    ? [
        { label: 'Humidity', value: `${weather.current?.humidity}%` },
        { label: 'Wind Speed', value: `${weather.current?.wind_speed} m/s` },
        { label: 'Pressure', value: `${weather.current?.pressure} hPa` },
      ]
    : [];

  return (
    <article className="grid gap-5 lg:grid-cols-[1.2fr_2fr]">
      <section className="animate-cardReveal rounded-3xl border border-sky-200/90 bg-white/80 p-5 shadow-[0_16px_30px_rgba(2,132,199,0.14)] backdrop-blur-md sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">City Search</p>
        <h2 className="mt-2 text-xl font-semibold text-sky-950">Check Weather Instantly</h2>
        <p className="mt-2 text-sm text-sky-900/75">
          Enter a city name to view current temperature and key weather conditions.
        </p>

        <form className="mt-5 space-y-3" onSubmit={handleSearch}>
          <label htmlFor="cityName" className="text-sm font-medium text-sky-800">
            City Name
          </label>
          <input
            id="cityName"
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="e.g. Chennai"
            className="h-12 w-full rounded-xl border border-sky-200 bg-sky-50/70 px-4 text-[15px] text-sky-950 placeholder:text-sky-400 outline-none transition-all duration-200 focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(2,132,199,0.3)] transition-all duration-200 hover:-translate-y-px hover:shadow-[0_14px_24px_rgba(2,132,199,0.34)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? <span className="inline-block animate-pulseSoft">Fetching weather...</span> : 'Get Weather Report'}
          </button>
        </form>

        {error ? (
          <p role="alert" className="animate-errorShake mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}
      </section>

      <section className="animate-cardReveal rounded-3xl border border-sky-200/90 bg-white/85 p-5 shadow-[0_16px_30px_rgba(2,132,199,0.14)] backdrop-blur-md sm:p-6">
        {weather ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0 animate-staggerIn">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">Current Conditions</p>
                <h3 className="mt-2 text-2xl font-bold text-sky-950 sm:text-3xl">{weather.locationName}</h3>
                <p className="mt-1 text-base capitalize text-sky-900/75">{weather.current?.weather?.[0]?.description}</p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-sky-50 px-3 py-2">
                {weather.current?.weather?.[0]?.icon ? (
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.current.weather[0].icon}@2x.png`}
                    alt={weather.current?.weather?.[0]?.main || 'weather icon'}
                    className="h-16 w-16 sm:h-20 sm:w-20"
                  />
                ) : null}
                <div>
                  <p className="text-5xl font-semibold leading-none text-sky-950 sm:text-6xl">
                    {Math.round(weather.current?.temp)}°
                  </p>
                  <p className="mt-1 text-sm text-sky-900/70">Feels like {Math.round(weather.current?.feels_like)}°C</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {highlightMetrics.map((metric, index) => (
                <article
                  key={metric.label}
                  className="animate-staggerIn rounded-2xl border border-sky-200/90 bg-gradient-to-b from-sky-50 to-cyan-50 p-4 transition-all duration-200 hover:-translate-y-px hover:from-sky-100 hover:to-cyan-100 hover:shadow-[0_10px_16px_rgba(2,132,199,0.14)]"
                  style={{ animationDelay: `${index * 100 + 80}ms` }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-sky-700">{metric.label}</p>
                  <p className="mt-2 text-lg font-bold text-sky-950">{metric.value}</p>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-sky-300 bg-sky-50/60 p-6 text-center">
            <div className="text-5xl">☁️</div>
            <h3 className="mt-4 text-xl font-semibold text-sky-900">No weather data yet</h3>
            <p className="mt-2 max-w-sm text-sm text-sky-800/80">
              Search for a city to view temperature, conditions, and atmospheric metrics in this dashboard.
            </p>
          </div>
        )}
      </section>
    </article>
  );
}

export default Weather;
