import {
  WEATHER_ICONS_DAY,
  WEATHER_ICONS_NIGHT,
  WEATHER_SUMMARY,
} from "../config.js";

class CurrentWeatherView {
  placeEl = document.querySelector(".place");
  regionEl = document.querySelector(".region");
  currentTempEl = document.querySelector(".temp");
  summaryEl = document.querySelector(".summary");
  weatherIcon_container = document.querySelector(".weather-icon");
  locationBtnEl = document.querySelector(".button");
  bodyEl = document.querySelector("body");
  spinnerCount = 0;
  isDay;

  _render(data) {
    this.isDay = data.isNight;

    this.placeEl.textContent = data.name;
    this.regionEl.textContent = data.region;
    this.currentTempEl.textContent = data.currTemp;
    this.summaryEl.textContent = WEATHER_SUMMARY[data.weatherCode];
    this._generateIcon(data);
  }

  _generateIcon(loc) {
    const iconImage = document.createElement("img");
    iconImage.src = this.isDay
      ? WEATHER_ICONS_DAY[loc.weatherCode]
      : WEATHER_ICONS_NIGHT[loc.weatherCode];
    iconImage.alt = "Icon";
    this.weatherIcon_container.replaceChildren(iconImage);
  }

  _showSpinner() {
    this.spinnerCount += 1;
    if (this.spinnerCount > 1 || document.querySelector(".loader-backdrop")) {
      return;
    }

    const markup = `
    <div class="loader-backdrop light-backdrop" role="status" aria-label="Loading weather">
        <div class="loader" aria-hidden="true"></div>
    </div>`;
    this.bodyEl.insertAdjacentHTML("afterbegin", markup);
  }

  _hideSpinner() {
    this.spinnerCount = Math.max(0, this.spinnerCount - 1);
    if (this.spinnerCount === 0) {
      document.querySelector(".loader-backdrop")?.remove();
    }
  }
}

export default new CurrentWeatherView();
