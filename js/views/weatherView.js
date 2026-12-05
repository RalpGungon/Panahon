class WeatherView {
  placeEl = document.querySelector(".place");
  regionEl = document.querySelector(".region");
  currentTempEl = document.querySelector(".temp");
  summaryEl = document.querySelector(".summary");
  locationBtnEl = document.querySelector(".button");
  feelsLikeEl = document.querySelector(".feelsLike-value");
  humidityEl = document.querySelector(".humidity-value");
  windEl = document.querySelector(".wind-value");
  rainChanceEl = document.querySelector(".rainChance-value");
  weatherIcon_container = document.querySelector(".weather-icon");
  forecastEl = document.querySelector(".forecast");
  searchFormEl = document.querySelector(".search-form");
  searchInputEl = document.querySelector(".search");
  data;

  getData(data) {
    this.data = data;
    console.log(this.data);
  }
}

export default new WeatherView();
