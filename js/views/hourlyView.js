import { WEATHER_ICONS } from "../config.js";

class HourlyForecastView {
  #parentElement = document.querySelector(".hourly-list");
  _render(data) {
    console.log(data);
    this.#parentElement.innerHTML = data.hourly
      .map((hour) => {
        const { time, temperature, weatherCode } = hour;
        console.log(time);
        return `
            <li>
                <span class="hourly-hour">${time}</span>
                <img class="hourly-icon" src="${WEATHER_ICONS[weatherCode]}" alt="Icon">
                <span class="hourly-temp">${temperature}°</span>
           </li>
        `;
      })
      .join("");
  }
}

export default new HourlyForecastView();
