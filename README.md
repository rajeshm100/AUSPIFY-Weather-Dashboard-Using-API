# India Weather Dashboard

A responsive weather dashboard built with vanilla HTML, CSS, and JavaScript. Search for an Indian city to see its current weather and five-day forecast.

## Features

- Search by city name or use quick-select buttons
- Current temperature, weather condition, humidity, and wind speed
- Five-day forecast with daily high and low temperatures and weather icons
- Loading messages and error handling
- Responsive layout for desktop and mobile

## Screenshots

### Desktop view

![Weather Dashboard desktop view](screenshots/desktop.png)

### Mobile view

![Weather Dashboard mobile view](screenshots/mobile.png)

## Links

- [GitHub repository](https://github.com/rajeshm100/AUSPIFY-Weather-Dashboard-Using-API)
- [Live website](https://rajeshm100.github.io/AUSPIFY-Weather-Dashboard-Using-API/)

## Testing

See the [Testing Checklist](TESTING.md) for steps to verify
the dashboard's features, error handling, and responsive layout.

## Technologies

- HTML5, CSS3, and JavaScript
- Fetch API, JSON, and async/await
- Open-Meteo geocoding and forecast APIs; no API key required
 
## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/rajeshm100/AUSPIFY-Weather-Dashboard-Using-API.git
   ```

2. Navigate to the project folder:

   ```bash
   cd AUSPIFY-Weather-Dashboard-Using-API
   ```

3. Open `index.html` in your browser. 

4. Enter an Indian city and select **Search**, or choose a quick-select city.

An internet connection is required.

## Project structure

    index.html               - Dashboard layout
    style.css                - Styling and responsive layout
    script.js                - API requests and dynamic updates
    README.md                - Project documentation
    TESTING.md               - Testing checklist
    screenshots/
        desktop.png          - Desktop screenshot
        mobile.png           - Mobile screenshot

## API error handling and validation

The dashboard validates city searches and handles API and connection errors:

| Situation | Message |
| --- | --- |
| Empty city name | Please enter an Indian city. |
| City not found | City not found in India. Please try another name. |
| Missing coordinates | Location data is unavailable. Please try another city. |
| Missing current weather data | Current weather is unavailable. Please try again. |
| HTTP error | Weather service error (status code). Please try again. |
| Request timeout | The request timed out. Please try again. |
| Connection failure | Could not connect. Check your internet connection. |
| Invalid API response | The weather service returned an invalid response. |
| Missing or inconsistent forecast data | Five-day forecast unavailable. |

Requests time out after 10 seconds. During a request, the input and buttons
are disabled. The refresh button remains disabled until a city has loaded
successfully.

## API documentation

- Geocoding: https://open-meteo.com/en/docs/geocoding-api
- Forecast: https://open-meteo.com/en/docs
