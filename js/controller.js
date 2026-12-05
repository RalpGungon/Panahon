import model, { state } from "./model.js";

import { getUserLocation } from "./Geolocation.js";
import CurrentWeatherView from "./views/currentWeatherView.js";
import SearchResultsView from "./views/searchResultView.js";

export class WeatherController {
  locationBtnEl = document.querySelector(".button");
  searchFormEl = document.querySelector(".search-form");
  searchInputEl = document.querySelector(".search");
  searchResultsEl = document.querySelector(".results");

  async controlCurrentWeather() {
    try {
      await model.loadWeather(state.default_location);
    } catch (error) {
      console.error(error);
    }
  }

  async handleLocationSuccess(position) {
    try {
      const { latitude: lat, longitude: lon } = position.coords;
      const { name, region } = await model.getPlaceName(lat, lon);

      await model.loadWeather({ name, region, lat, lon });
    } catch (error) {
      console.error(error);
    }
  }

  handleLocationError(error) {
    console.error(error);
  }

  async initGeoLocation() {
    try {
      if (!navigator.geolocation) {
        alert("Geolocation is not supported");
        return;
      }
      CurrentWeatherView._showSpinner();

      const position = await getUserLocation();
      await this.handleLocationSuccess(position);
    } catch (error) {
      console.error(error.message);
      if (error.code === 1 || error.code === 2 || error.code === 3) {
        await model.loadWeather(state.default_location);
        const controller = new AbortController();
      }
    } finally {
      CurrentWeatherView._hideSpinner();
    }
  }

  async handleSearchSubmit(event) {
    event.preventDefault();

    const query = this.searchInputEl.value.trim();
    if (!query) return;

    await model.searchCity(query);
    SearchResultsView.renderSearchResults();
    this.searchInputEl.value = "";
  }

  handleSearchResultBtn(e) {
    const item = e.target.closest(".search-result");
    if (!item) return;

    const location = state.searchResults[+item.dataset.index];
    console.log(location);
    model.loadWeather(location);
    this.searchResultsEl.innerHTML = "";
  }

  init() {
    this.locationBtnEl.addEventListener("click", () => this.initGeoLocation());
    this.searchFormEl.addEventListener("submit", (event) =>
      this.handleSearchSubmit(event),
    );

    this.searchResultsEl.addEventListener("click", (e) =>
      this.handleSearchResultBtn(e),
    );
    this.controlCurrentWeather();
  }
}

const weatherController = new WeatherController();
weatherController.init();
