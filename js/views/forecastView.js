// import dayjs from "dayjs";
import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.19/+esm";
import { WEATHER_ICONS_DAY, WEATHER_SUMMARY } from "../config.js";

class ForecastView {
  forecastEl = document.querySelector(".forecast");

  _render(data) {
    this.forecastEl.innerHTML = data.forecast
      .map((date) => {
        const day = dayjs(date.date);
        return `
          <li>
            <span class="forecast-day">
              ${day.isSame(dayjs(), "day") ? "Today" : day.format("dddd")}
            </span>

            <span class="forecast-condition">
              <img src="${WEATHER_ICONS_DAY[data.weatherCode]}" alt="Icon">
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
