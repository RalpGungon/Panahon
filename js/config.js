// https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max,temperature_2m_min,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,weather_code,rain
// https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=10&language=en&format=json
// /https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=15.909531061876377&lon=120.99526671030316&addressdetails=1
export const WEATHER_URL = "https://api.open-meteo.com/v1/forecast?";
export const GEOCODING_URL =
  "https://geocoding-api.open-meteo.com/v1/search?name=";
export const OPEN_METEO_PARAMETERS =
  "daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,weather_code,rain&timezone=auto";

export const NOMINATIM_URL =
  "https://nominatim.openstreetmap.org/reverse?format=jsonv2&";

const METEOCONS_URL = "https://cdn.meteocons.com/3.0.0-next.10/svg/";
export const TIMEOUT_SEC = 5;

export const WEATHER_SUMMARY = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snowfall",
  73: "Moderate snowfall",
  75: "Heavy snowfall",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  97: "Heavy thunderstorm",
  99: "Thunderstorm with heavy hail",
};

export const WEATHER_ICONS = {
  0: `${METEOCONS_URL}fill/clear-day.svg`,
  1: `${METEOCONS_URL}fill/partly-cloudy-day.svg`,
  2: `${METEOCONS_URL}fill/partly-cloudy-day.svg`,
  3: `${METEOCONS_URL}fill/overcast.svg`,
  45: `${METEOCONS_URL}fill/fog.svg`,
  48: `${METEOCONS_URL}fill/fog.svg`,
  51: `${METEOCONS_URL}fill/drizzle.svg`,
  53: `${METEOCONS_URL}fill/drizzle.svg`,
  55: `${METEOCONS_URL}fill/drizzle.svg`,
  56: `${METEOCONS_URL}fill/sleet.svg`,
  57: `${METEOCONS_URL}fill/sleet.svg`,
  61: `${METEOCONS_URL}fill/rain.svg`,
  63: `${METEOCONS_URL}fill/rain.svg`,
  65: `${METEOCONS_URL}fill/rain.svg`,
  66: `${METEOCONS_URL}fill/sleet.svg`,
  67: `${METEOCONS_URL}fill/sleet.svg`,
  71: `${METEOCONS_URL}fill/snow.svg`,
  73: `${METEOCONS_URL}fill/snow.svg`,
  75: `${METEOCONS_URL}fill/snow.svg`,
  77: `${METEOCONS_URL}fill/snow.svg`,
  80: `${METEOCONS_URL}fill/rain.svg`,
  81: `${METEOCONS_URL}fill/rain.svg`,
  82: `${METEOCONS_URL}fill/extreme-day-rain.svg`,
  85: `${METEOCONS_URL}fill/snow.svg`,
  86: `${METEOCONS_URL}fill/snow.svg`,
  95: `${METEOCONS_URL}fill/thunderstorms.svg`,
  96: `${METEOCONS_URL}fill/thunderstorms-extreme.svg`,
  97: `${METEOCONS_URL}fill/thunderstorms-extreme.svg`,
  99: `${METEOCONS_URL}fill/thunderstorms-extreme.svg`,
};
