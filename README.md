# Panahon

Panahon is a browser-based weather application that shows current conditions,
24-hour hourly weather, and a five-day forecast for Manila or a selected city.

## Features

- Displays the current temperature and weather summary
- Shows current humidity, wind speed, apparent temperature, and rain probability
- Displays an hourly forecast for the next 24 hours
- Displays a forecast section with minimum and maximum temperatures
- Searches for cities using the Open-Meteo geocoding API
- Uses the browser Geolocation API to detect the user's location
- Falls back to Manila when geolocation is unavailable or denied
- Uses weather icons and loading indicators for the application states

## Technologies Used

| Technology                                                               | Purpose                                             |
| ------------------------------------------------------------------------ | --------------------------------------------------- |
| HTML5                                                                    | Application structure and semantic layout           |
| CSS3                                                                     | Styling, responsive layouts, and loading animations |
| JavaScript ES Modules                                                    | Application logic and DOM updates                   |
| [Day.js](https://dayjs.org/)                                             | Formatting and comparing forecast dates             |
| [Open-Meteo Forecast API](https://open-meteo.com/)                       | Current weather and forecast data                   |
| [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) | City search and coordinates                         |
| [Nominatim](https://nominatim.org/)                                      | Reverse geocoding for browser location names        |
| [Meteocons](https://github.com/basmilius/weather-icons)                  | Weather condition icons                             |
| [Google Fonts](https://fonts.google.com/)                                | Bricolage Grotesque font                            |
| npm                                                                      | Dependency and package-lock management              |

No API key is required for the public APIs used by this project.

## Project Structure

```text
panahon/
├── index.html
├── main.css
├── package.json
├── package-lock.json
├── .gitignore
├── assets/
│   ├── favicon.svg
│   └── screenshots/
│       ├── current_mobile.jpg
│       ├── current_temp_desktop.png
│       ├── next24hrs_desktop.png
│       ├── next5days_desktop.png
│       └── next5days_mobile.jpg
└── js/
    ├── Geolocation.js
    ├── config.js
    ├── controller.js
    ├── helper.js
    ├── model.js
    └── views/
        ├── currentWeatherView.js
        ├── detailsView.js
        ├── forecastView.js
        ├── hourlyView.js
        ├── searchResultView.js
        └── weatherView.js
```

- `index.html` contains the page structure and loads the JavaScript controller.
- `main.css` contains the application styles and responsive layout.
- `js/controller.js` initializes the application and handles user interactions.
- `js/model.js` manages application state and fetches weather and location data.
- `js/config.js` contains API endpoints, request parameters, and weather mappings.
- `js/helper.js` provides the shared `fetch` and JSON response helper.
- `js/Geolocation.js` wraps the browser Geolocation API in a promise.
- `js/views/` contains modules that render the weather, details, hourly forecast, daily forecast, and search results.

## Installation and Setup

### Prerequisites

- A current web browser
- [Node.js](https://nodejs.org/) and npm
- Internet access for the weather APIs, fonts, icons, and Day.js CDN

### Clone the repository

```bash
git clone https://github.com/RalpGungon/Panahon.git
cd Panahon
```

### Install dependencies

```bash
npm install
```

The project declares Day.js in `package.json`, and a lockfile is included for reproducible installs. No environment variables or API keys are required.

## How to Run

Because the application uses JavaScript ES modules, serve it through a local web server instead of opening `index.html` directly.

Using Python 3 on Windows:

```bash
py -m http.server 8000
```

Using Python 3 on macOS or Linux:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

There is currently no `start` or `dev` npm script in `package.json`.

## Usage

1. Open the application in a browser.
2. View weather for Manila, the default location, or allow location access and select **Use my location**.
3. Enter a city name in the search field and submit the form.
4. Choose one of the returned city results to load its weather.
5. Review the current temperature, weather summary, daily details, next 24 hours, and five-day forecast.

Example city searches include `Manila`, `Tokyo`, `Berlin`, or `New York`.

Geolocation requires browser permission and may require HTTPS or `localhost` to operate in the browser.

## Screenshots

**Desktop**

![Current weather desktop view](./assets/screenshots/current_temp_desktop.png)

![Next 24 hours desktop view](./assets/screenshots/next24hrs_desktop.png)

![Next 5 days desktop view](./assets/screenshots/next5days_desktop.png)

**Mobile**

![Current weather mobile view](./assets/screenshots/current_mobile.jpg)

![Next 5 days mobile view](./assets/screenshots/next5days_mobile.jpg)

## Live Demo

**Live demo:** [View Panahon](https://panahon-miur.onrender.com)

## Future Improvements

- Add unit selection for Celsius and Fahrenheit
- Improve loading and error states for API failures
- Cache recently searched locations
- Add support for more languages
- Add automated tests and a package-based development server

## Author

- **Ralp Lauren Gungon**
- GitHub: [RalpGungon](https://github.com/RalpGungon)

## License

The `package.json` declares the **ISC** license. A standalone `LICENSE` file is not currently included in the repository.
