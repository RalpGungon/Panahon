class DetailsView {
  feelsLikeEl = document.querySelector(".feelsLike-value");
  humidityEl = document.querySelector(".humidity-value");
  windEl = document.querySelector(".wind-value");
  rainChanceEl = document.querySelector(".rainChance-value");

  _render(data) {
    this.feelsLikeEl.textContent = `${data.feelsLike}°`;
    this.humidityEl.textContent = `${data.humidity}%`;
    this.windEl.textContent = `${data.wind}km/h`;
    this.rainChanceEl.textContent = `${data.rain_chance}%`;
  }
}

export default new DetailsView();
