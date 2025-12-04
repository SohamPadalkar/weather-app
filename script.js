// Get references to DOM elements
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
let currentTimezoneOffset = null;

// DOM elements
const cityNameEl = document.getElementById("city-name");
const dateTextEl = document.getElementById("date-text");
const timeTextEl = document.getElementById("time-text");
const tempTextEl = document.getElementById("temperature-text");
const descTextEl = document.getElementById("description-text");
const cityImageEl = document.getElementById("city-image");

// When user clicks search
searchBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Please enter a city name");
        return;
    }

    const data = await fetchWeather(city);
    if (!data) return;

    updateUI(data);
});

// WEATHER API FUNCTION
async function fetchWeather(city) {
    const apiKey = "4db202830428c89d724d82a03f4bef2a";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        console.log(data);
        return data;

    } catch (error) {
        alert(error.message);
    }
}

// UPDATE UI
function updateUI(data) {
    cityNameEl.textContent = data.name;
    tempTextEl.textContent = Math.round(data.main.temp) + "°C";
    descTextEl.textContent = data.weather[0].description;

    cityNameEl.textContent = data.name;
    tempTextEl.textContent = Math.round(data.main.temp) + "°C";
    descTextEl.textContent = data.weather[0].description;

    // 🎨 Update background based on weather
    updateBackground(data);

    // Date
    dateTextEl.textContent = new Date().toDateString();

    // Store timezone offset
    currentTimezoneOffset = data.timezone;

    // Update clock immediately
    updateClock();

    // Fix image name (remove spaces, lowercase)
    const cityKey = data.name.toLowerCase().replace(/\s+/g, "");
    cityImageEl.src = `${cityKey}.png`;
}

// LIVE CLOCK
function updateClock() {
    if (currentTimezoneOffset === null) return;

    const nowUTC = Date.now() + new Date().getTimezoneOffset() * 60000;
    const cityTime = new Date(nowUTC + currentTimezoneOffset * 1000);

    timeTextEl.textContent = cityTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

// Auto update every second
setInterval(updateClock, 1000);

function updateBackground(data) {
    const condition = data.weather[0].main.toLowerCase();  // "clear", "clouds", "rain", etc.
    const icon = data.weather[0].icon;                     // e.g. "01d" or "01n"
    const isNight = icon.includes("n");

    // Remove any previous theme classes
    document.body.classList.remove("sunny", "cloudy", "rainy", "night");

    if (isNight) {
        document.body.classList.add("night");
        return;
    }

    if (condition.includes("cloud")) {
        document.body.classList.add("cloudy");
    } else if (condition.includes("rain") || condition.includes("drizzle") || condition.includes("thunder")) {
        document.body.classList.add("rainy");
    } else if (condition.includes("clear")) {
        document.body.classList.add("sunny");
    } else {
        // default fallback
        document.body.classList.add("cloudy");
    }
}
