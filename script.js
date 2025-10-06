const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfoDiv = document.getElementById("weather-info");
const cityNameEl = document.getElementById("cityName");
const temperatureEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const errorMessageEl = document.getElementById("error-message");

// OpenWeatherMap API key
const apiKey = "981586afa9c60502fb58579930b8e526";

function getWeatherDescription(code) {
  const codes = {
    200: "Thunderstorm with light rain",
    201: "Thunderstorm with rain",
    202: "Thunderstorm with heavy rain",
    210: "Light thunderstorm",
    211: "Thunderstorm",
    212: "Heavy thunderstorm",
    221: "Ragged thunderstorm",
    230: "Thunderstorm with light drizzle",
    231: "Thunderstorm with drizzle",
    232: "Thunderstorm with heavy drizzle",
    300: "Light drizzle",
    301: "Drizzle",
    302: "Heavy drizzle",
    500: "Light rain",
    501: "Moderate rain",
    502: "Heavy rain",
    600: "Light snow",
    601: "Snow",
    602: "Heavy snow",
    701: "Mist",
    711: "Smoke",
    721: "Haze",
    731: "Dust",
    741: "Fog",
    800: "Clear sky",
    801: "Few clouds",
    802: "Scattered clouds",
    803: "Broken clouds",
    804: "Overcast clouds",
  };
  return codes[code] || "Unknown weather";
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    showError("Please enter a city name.");
  }
});

function getWeather(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric`;

  fetch(apiUrl)
    .then(async (response) => {
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "City not found or API error");
      }
      return data;
    })
    .then((data) => {
      const weatherData = {
        data: {
          values: {
            temperature: data.main.temp,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            weatherCode: data.weather[0].id,
          },
        },
        location: {
          name: data.name,
        },
      };
      displayWeather(weatherData);
    })
    .catch((error) => {
      showError(error.message);
    });
}

function displayWeather(data) {
  if (data && data.data && data.location) {
    errorMessageEl.classList.add("hide");
    weatherInfoDiv.classList.remove("hide");

    const location = data.location.name;
    const temperature = data.data.values.temperature;
    const humidity = data.data.values.humidity;
    const windSpeed = data.data.values.windSpeed;
    const weatherCode = data.data.values.weatherCode;
    const description = getWeatherDescription(weatherCode);

    cityNameEl.textContent = location;
    temperatureEl.textContent = `Temperature: ${temperature}°C`;
    descriptionEl.innerHTML = `
      Description: ${description}<br>
      💨 Wind Speed: ${windSpeed} m/s<br>
      💧 Humidity: ${humidity}%`;
  } else {
    showError("Could not retrieve weather data for that location.");
  }
}

function showError(message) {
  weatherInfoDiv.classList.add("hide");
  errorMessageEl.classList.remove("hide");
  errorMessageEl.textContent = message;
}
