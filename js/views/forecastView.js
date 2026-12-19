// import dayjs from "dayjs";
import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.19/+esm";
import {
  WEATHER_ICONS_DAY,
  WEATHER_ICONS_NIGHT,
  WEATHER_SUMMARY,
} from "../config.js";

class ForecastView {
  forecastEl = document.querySelector(".forecast");
  isDay;

  _render(data) {
    this.isDay = data.isNight;

    this.forecastEl.innerHTML = data.forecast
      .map((date) => {
        const day = dayjs(date.date);
        return `
          <li>
            <span class="forecast-day">
              ${day.isSame(dayjs(), "day") ? "Today" : day.format("dddd")}
            </span>

            <span class="forecast-condition">
              <img src="${this.isDay ? WEATHER_ICONS_DAY[data.weatherCode] : WEATHER_ICONS_NIGHT[data.weatherCode]}" alt="Icon">
              <span>${WEATHER_SUMMARY[data.weatherCode]}</span>
            </span>

            <span class="forecast-range">
              ${date.min}° / ${date.max}°
            </span>
          </li>`;
      })
      .join("");
  }
}

export default new ForecastView();
