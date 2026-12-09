
const button = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherIcon = document.getElementById("weatherIcon");

const apiKey = "YOUR_OPENWEATHER_API_KEY";

let isLoading = false;

async function searchWeather() {
  if (isLoading) return;

  const city = cityInput.value.trim();

  if (!city) {
    alert("Please enter a city name.");
    cityInput.focus();
    return;
  }

  isLoading = true;
  button.disabled = true;

  const originalButtonText = button.innerText;
  button.innerText = "Searching...";

  try {
    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || Number(data.cod) !== 200) {
      if (response.status === 404) {
        throw new Error("City not found. Please check the city name.");
      }

      if (response.status === 401) {
        throw new Error("Weather API authentication failed.");
      }

      if (response.status === 429) {
        throw new Error("Too many requests. Please try again later.");
      }

      throw new Error("Unable to fetch weather information.");
    }

    const condition = data.weather[0].main.toLowerCase();

    if (condition.includes("clear")) {
      weatherIcon.innerText = "☀️";
      document.body.style.background =
        "linear-gradient(to right, #ff9966, #ff5e62)";
    } else if (condition.includes("rain")) {
      weatherIcon.innerText = "🌧️";
      document.body.style.background =
        "linear-gradient(to right, #4b79a1, #283e51)";
    } else if (condition.includes("drizzle")) {
      weatherIcon.innerText = "🌦️";
      document.body.style.background =
        "linear-gradient(to right, #89f7fe, #66a6ff)";
    } else if (condition.includes("thunderstorm")) {
      weatherIcon.innerText = "⛈️";
      document.body.style.background =
        "linear-gradient(to right, #232526, #414345)";
    } else if (condition.includes("snow")) {
      weatherIcon.innerText = "❄️";
      document.body.style.background =
        "linear-gradient(to right, #e6dada, #274046)";
    } else if (condition.includes("cloud")) {
      weatherIcon.innerText = "☁️";
      document.body.style.background =
        "linear-gradient(to right, #bdc3c7, #2c3e50)";
    } else {
      weatherIcon.innerText = "🌤️";
      document.body.style.background =
        "linear-gradient(to right, #74ebd5, #9face6)";
    }

    document.getElementById("cityName").innerText =
      data.name;

    document.getElementById("temperature").innerText =
      `Temperature: ${data.main.temp.toFixed(1)}°C`;

    document.getElementById("humidity").innerText =
      `Humidity: ${data.main.humidity}%`;

    // Convert wind speed from m/s to km/h.
    const windSpeed = (data.wind.speed * 3.6).toFixed(1);

    document.getElementById("wind").innerText =
      `Wind Speed: ${windSpeed} km/h`;

  } catch (error) {
    console.error("Weather request failed:", error);

    alert(
      error instanceof TypeError
        ? "Network error. Please check your internet connection."
        : error.message
    );

  } finally {
    isLoading = false;
    button.disabled = false;
    button.innerText = originalButtonText;
  }
}

button.addEventListener("click", searchWeather);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchWeather();
  }
});

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
