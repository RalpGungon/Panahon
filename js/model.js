import {
  WEATHER_URL,
  OPEN_METEO_PARAMETERS,
  NOMINATIM_URL,
  GEOCODING_URL,
} from "./config.js";

import CurrentWeatherView from "./views/currentWeatherView.js";
import detailsView from "./views/detailsView.js";
import hourlyView from "./views/hourlyView.js";
import forecastView from "./views/forecastView.js";
import searchResultView from "./views/searchResultView.js";
import { getJSON } from "./helper.js";

import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.19/+esm";

export const state = {
  default_location: {
    name: "Manila",
    region: "Philippines",
    lat: 14.6042,
    lon: 120.9822,
  },
  location: {},
  searchResults: [],
};

export class WeatherModel {
  async loadWeather(location) {
    try {
      CurrentWeatherView._showSpinner();
      const { lat, lon } = location;
      const data = await getJSON(
        `${WEATHER_URL}latitude=${lat}&longitude=${lon}&${OPEN_METEO_PARAMETERS}`,
      );

      console.log(data);

      state.location = {
        ...location,
        currTemp: +data.current.temperature_2m.toFixed(0),
        feelsLike: +data.current.apparent_temperature.toFixed(0),
        humidity: +data.current.relative_humidity_2m,
        wind: +data.current.wind_speed_10m.toFixed(0),
        weatherCode: +data.current.weather_code,
        rain_chance: data.daily.precipitation_probability_max[0],
        forecast: data.daily.time.map((date, i) => ({
          date,
          max: +data.daily.temperature_2m_max[i].toFixed(0),
          min: +data.daily.temperature_2m_min[i].toFixed(0),
          rain_chance: data.daily.precipitation_probability_max[i],
        })),

        hourly: data.hourly.time.slice(0, 10).map((t, i) => {
          const hour = dayjs(t);
          return {
            time: hour.isSame(dayjs(), "hour") ? "Now" : hour.format("h A"),
            temperature: Math.round(data.hourly.temperature_2m[i]),
            weatherCode: data.hourly.weather_code[i],
          };
        }),
      };

      [CurrentWeatherView, detailsView, hourlyView, forecastView].map((obj) =>
        obj._render(state.location),
      );

      console.log("Current location data: ", state.location);
    } catch (error) {
      throw error;
    } finally {
      CurrentWeatherView._hideSpinner();
    }
  }

  async getPlaceName(lat, lon) {
    try {
      const data = await getJSON(
        `${NOMINATIM_URL}lat=${lat}&lon=${lon}&addressdetails=1`,
      );

      const { village, town, country } = data.address;
      console.log(data.address);
      return {
        name: village || town || "Unknown place",
        region: country,
      };
    } catch (error) {
      console.error(error);
    }
  }

  async searchCity(query) {
    try {
      const data = await getJSON(
        `${GEOCODING_URL}${encodeURIComponent(query)}&count=5&language=en&format=json`,
      );

      if (!data.results) {
        state.searchResults = [];
        searchResultView.renderSearchMessage("City not found!");
        return;
      }

      state.searchResults = data.results.map((result) => ({
        name: result.name,
        region: [result.admin1, result.country].filter(Boolean).join(", "),
        lat: result.latitude,
        lon: result.longitude,
      }));

      console.log("City Data:", data);
      console.log(state.searchResults);
    } catch (error) {
      console.error(error);
    }
  }
}

export default new WeatherModel();
