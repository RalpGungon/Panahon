import { WEATHER_ICONS_DAY, WEATHER_ICONS_NIGHT } from "../config.js";

class HourlyForecastView {
  #parentElement = document.querySelector(".hourly-list");
  isDay;
  _render(data) {
    this.isDay = data.isNight;
    this.#parentElement.innerHTML = data.hourly
      .map((hour) => {
        const { time, temperature, weatherCode } = hour;
        return `
            <li>
                <span class="hourly-hour">${time}</span>
                <img class="hourly-icon" src="${this.isDay ? WEATHER_ICONS_DAY[weatherCode] : WEATHER_ICONS_NIGHT[weatherCode]}" alt="Icon">
                <span class="hourly-temp">${temperature}°</span>
           </li>
        `;
      })
      .join("");
  }
}

export default new HourlyForecastView();
