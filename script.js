const form = document.querySelector("#search-form");
const input = document.querySelector("#city-input");
const status = document.querySelector("#status");
const card = document.querySelector("#weather-card");
const buttons = document.querySelectorAll("button");
const refreshButton = document.querySelector("#refresh-button");

let selectedCity = "";

function weatherDescription(code) {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
  };

  return descriptions[code] ?? "Unknown condition";
}

function weatherIcon(code) {
  let drawing;

  if (code === 0 || code === 1) {
    drawing = '<circle cx="12" cy="12" r="5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>';
  } else if (code === 2 || code === 3) {
    drawing = '<path d="M5 18h14a3 3 0 0 0 0-6h-1a6 6 0 0 0-11-2 4 4 0 0 0-2 8z"/>';
  } else if (code === 45 || code === 48) {
    drawing = '<path d="M4 9h16M2 13h20M5 17h14"/>';
  } else if (code >= 95) {
    drawing = '<path d="M5 14h14a3 3 0 0 0 0-6h-1a6 6 0 0 0-11-2 4 4 0 0 0-2 8zm8 0-3 5h3l-1 3 4-6h-3z"/>';
  } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    drawing = '<path d="M5 13h14a3 3 0 0 0 0-6h-1A6 6 0 0 0 7 5a4 4 0 0 0-2 8zm2 4v2m5-2v2m5-2v2"/>';
  } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    drawing = '<path d="M5 13h14a3 3 0 0 0 0-6h-1A6 6 0 0 0 7 5a4 4 0 0 0-2 8zm2 4-1 3m6-3-1 3m6-3-1 3"/>';
  } else {
    drawing = '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01"/>';
  }

  const icon = document.createElement("span");
  icon.className = "weather-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>`;
  return icon;
}

async function getJson(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(url, { signal: controller.signal });

    if (!response.ok) {
      throw new Error(
        `Weather service error (${response.status}). Please try again.`
      );
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The request timed out. Please try again.");
    }

    if (error instanceof TypeError) {
      throw new Error("Could not connect. Check your internet connection.");
    }

    if (error instanceof SyntaxError) {
      throw new Error("The weather service returned an invalid response.");
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

function renderForecast(daily) {
  const container = document.querySelector("#forecast");
  container.replaceChildren();

  const fields = [
    daily?.time,
    daily?.weather_code,
    daily?.temperature_2m_max,
    daily?.temperature_2m_min
  ];

  if (
    !fields.every(Array.isArray) ||
    daily.time.length === 0 ||
    !fields.every(field => field.length === daily.time.length)
  ) {
    container.textContent = "Five-day forecast unavailable.";
    return;
  }

  daily.time.forEach((date, index) => {
    const day = document.createElement("div");
    day.className = "forecast-day";

    const title = document.createElement("strong");
    const parsedDate = new Date(`${date}T00:00:00Z`);
    title.textContent = Number.isNaN(parsedDate.getTime())
      ? date
      : new Intl.DateTimeFormat("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
          timeZone: "UTC"
        }).format(parsedDate);

    const condition = document.createElement("p");
    const code = daily.weather_code[index];
    condition.append(
      weatherIcon(code),
      document.createTextNode(weatherDescription(code))
    );

    const temperatures = document.createElement("p");
    const high = daily.temperature_2m_max[index];
    const low = daily.temperature_2m_min[index];
    temperatures.textContent =
      `High: ${high == null ? "Unavailable" : `${high} °C`} · ` +
      `Low: ${low == null ? "Unavailable" : `${low} °C`}`;

    day.append(title, condition, temperatures);
    container.append(day);
  });
}

async function showWeather(city) {
  city = city.trim();
  status.classList.remove("error");

  if (!city) {
    status.textContent = "Please enter an Indian city.";
    status.classList.add("error");
    input.focus();
    return;
  }

  buttons.forEach(button => {
    button.disabled = true;
  });
  input.disabled = true;
  status.textContent = "Loading weather...";

  try {
    const geoParams = new URLSearchParams({
      name: city,
      countryCode: "IN",
      count: "1"
    });

    const geo = await getJson(
      `https://geocoding-api.open-meteo.com/v1/search?${geoParams}`
    );

    if (!geo.results?.length) {
      throw new Error("City not found in India. Please try another name.");
    }

    const place = geo.results[0];

    if (place.latitude == null || place.longitude == null) {
      throw new Error("Location data is unavailable. Please try another city.");
    }

    const forecastParams = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
      daily: "weather_code,temperature_2m_max,temperature_2m_min",
      forecast_days: "5",
      timezone: "auto",
      wind_speed_unit: "kmh"
    });

    const forecast = await getJson(
      `https://api.open-meteo.com/v1/forecast?${forecastParams}`
    );

    const weather = forecast.current;

    if (
      !weather ||
      weather.temperature_2m == null ||
      weather.relative_humidity_2m == null ||
      weather.wind_speed_10m == null ||
      weather.weather_code == null
    ) {
      throw new Error("Current weather is unavailable. Please try again.");
    }

    document.querySelector("#location").textContent =
      [place.name, place.admin1, "India"].filter(Boolean).join(", ");
    document.querySelector("#temperature").textContent =
      `${weather.temperature_2m} °C`;
    document.querySelector("#condition").replaceChildren(
      weatherIcon(weather.weather_code),
      document.createTextNode(weatherDescription(weather.weather_code))
    );
    document.querySelector("#humidity").textContent =
      `Humidity: ${weather.relative_humidity_2m}%`;
    document.querySelector("#wind").textContent =
      `Wind speed: ${weather.wind_speed_10m} km/h`;

    renderForecast(forecast.daily);

    selectedCity = city;
    document.querySelector("#last-updated").textContent =
      `Last updated: ${new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(new Date())}`;

    card.hidden = false;
    status.textContent = "";
  } catch (error) {
    status.textContent = error.message || "Something went wrong. Please try again.";
    status.classList.add("error");
  } finally {
    buttons.forEach(button => {
      button.disabled = false;
    });
    refreshButton.disabled = !selectedCity;
    input.disabled = false;
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  showWeather(input.value);
});

document.querySelectorAll("[data-city]").forEach(button => {
  button.addEventListener("click", () => {
    input.value = button.dataset.city;
    showWeather(input.value);
  });
});

refreshButton.addEventListener("click", () => {
  input.value = selectedCity;
  showWeather(selectedCity);
}); 