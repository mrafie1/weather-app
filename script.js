const body = document.body;
const weatherForm = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city-input");
const displayCity = document.querySelector("#display-city");
const displayTemperature = document.querySelector("#display-temperature");
const displayHumidity = document.querySelector("#display-humidity");
const displayWind = document.querySelector("#display-wind");
const displayWindDirection = document.querySelector("#display-wind-direction");
const displayStatus = document.querySelector("#display-status");
const displayEmoji = document.querySelector("#display-emoji");
const displayErrorMessage = document.querySelector("#display-error");

const weatherCodes = {
  0: ["Clear sky", "☀️"],
  1: ["Mainly clear", "🌤️"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Freezing fog", "🌫️❄️"],
  51: ["Light drizzle", "🌦️"],
  53: ["Moderate drizzle", "🌦️"],
  55: ["Heavy drizzle", "🌧️"],
  56: ["Light freezing drizzle", "🧊"],
  57: ["Heavy freezing drizzle", "🧊🌧️"],
  61: ["Light rain", "🌧️"],
  63: ["Moderate rain", "🌧️"],
  65: ["Heavy rain", "🌧️💧"],
  66: ["Light freezing rain", "❄️"],
  67: ["Heavy freezing rain", "❄️🌧️"],
  71: ["Light snow", "❄️"],
  73: ["Moderate snow", "🌨️"],
  75: ["Heavy snow", "🌨️❄️"],
  77: ["Snow grains", "❄️"],
  80: ["Slight rain showers", "🌦️"],
  81: ["Moderate rain showers", "🌧️"],
  82: ["Violent rain showers", "🌧️⚡"],
  85: ["Slight snow showers", "🌨️"],
  86: ["Heavy snow showers", "🌨️❄️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm with slight hail", "⛈️🧊"],
  99: ["Thunderstorm with heavy hail", "⛈️⚠️"]
};

const dayBackgrounds = {
  0: "linear-gradient(to bottom, #fceabb, #f8b500)",
  1: "linear-gradient(to bottom, #fefcea, #f1da36)",
  2: "linear-gradient(to bottom, #d7d2cc, #304352)",
  3: "linear-gradient(to bottom, #757f9a, #d7dde8)",
  45: "linear-gradient(to bottom, #3e5151, #decba4)",
  48: "linear-gradient(to bottom, #3e5151, #e0eafc)",
  51: "linear-gradient(to bottom, #74ebd5, #ACB6E5)",
  53: "linear-gradient(to bottom, #667db6, #0082c8)",
  55: "linear-gradient(to bottom, #2c3e50, #3498db)",
  56: "linear-gradient(to bottom, #c2e9fb, #a1c4fd)",
  57: "linear-gradient(to bottom, #a1c4fd, #c2e9fb)",
  61: "linear-gradient(to bottom, #89f7fe, #66a6ff)",
  63: "linear-gradient(to bottom, #4facfe, #00f2fe)",
  65: "linear-gradient(to bottom, #283e51, #485563)",
  66: "linear-gradient(to bottom, #d7d2cc, #304352)",
  67: "linear-gradient(to bottom, #c31432, #240b36)",
  71: "linear-gradient(to bottom, #e0eafc, #cfdef3)",
  73: "linear-gradient(to bottom, #c9d6ff, #e2e2e2)",
  75: "linear-gradient(to bottom, #83a4d4, #b6fbff)",
  77: "linear-gradient(to bottom, #e6dada, #274046)",
  80: "linear-gradient(to bottom, #92fe9d, #00c9ff)",
  81: "linear-gradient(to bottom, #4ca1af, #2c3e50)",
  82: "linear-gradient(to bottom, #000046, #1cb5e0)",
  85: "linear-gradient(to bottom, #e0eafc, #cfdef3)",
  86: "linear-gradient(to bottom, #83a4d4, #b6fbff)",
  95: "linear-gradient(to bottom, #232526, #414345)",
  96: "linear-gradient(to bottom, #3a6073, #16222a)",
  99: "linear-gradient(to bottom, #0f2027, #2c5364)"
};

const nightBackgrounds = {
  0: "linear-gradient(to bottom, #0f2027, #203a43, #2c5364)",
  1: "linear-gradient(to bottom, #2c3e50, #4ca1af)",
  2: "linear-gradient(to bottom, #485563, #29323c)",
  3: "linear-gradient(to bottom, #232526, #414345)",
  45: "linear-gradient(to bottom, #606c88, #3f4c6b)",
  48: "linear-gradient(to bottom, #2C3E50, #BDC3C7)",
  51: "linear-gradient(to bottom, #3E5151, #DECBA4)",
  53: "linear-gradient(to bottom, #434343, #000000)",
  55: "linear-gradient(to bottom, #000428, #004e92)",
  56: "linear-gradient(to bottom, #283E51, #485563)",
  57: "linear-gradient(to bottom, #2C5364, #203A43)",
  61: "linear-gradient(to bottom, #2C3E50, #4CA1AF)",
  63: "linear-gradient(to bottom, #485563, #29323C)",
  65: "linear-gradient(to bottom, #000000, #434343)",
  66: "linear-gradient(to bottom, #1F1C2C, #928DAB)",
  67: "linear-gradient(to bottom, #1A2980, #26D0CE)",
  71: "linear-gradient(to bottom, #243B55, #141E30)",
  73: "linear-gradient(to bottom, #2b5876, #4e4376)",
  75: "linear-gradient(to bottom, #141E30, #243B55)",
  77: "linear-gradient(to bottom, #2c3e50, #bdc3c7)",
  80: "linear-gradient(to bottom, #283E51, #485563)",
  81: "linear-gradient(to bottom, #1c92d2, #f2fcfe)",
  82: "linear-gradient(to bottom, #000046, #1CB5E0)",
  85: "linear-gradient(to bottom, #8e9eab, #eef2f3)",
  86: "linear-gradient(to bottom, #283E51, #485563)",
  95: "linear-gradient(to bottom, #0F2027, #203A43, #2C5364)",
  96: "linear-gradient(to bottom, #232526, #414345)",
  99: "linear-gradient(to bottom, #000000, #434343)"
};

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();

    const city = cityInput.value;

    if (city) {
        try {
            const responseCoordinates = await getCoordinates(city);
            const weatherData = await getWeatherData(responseCoordinates);
            const currentTime = await getCurrentTime(responseCoordinates);

            updateDisplay(city, currentTime, weatherData);
        }
        catch (error){
            console.error(error);
            displayError(error);
        }
    } else {
        displayError("Please enter a city!");
    }

});

async function getCoordinates(input) {

    const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${input}&limit=2&format=json`);
    if (!response.ok) {
        throw new Error("Could not fetch weather data!");
    } 

    const responseObject = await response.json();
    if (responseObject.length === 0) {
        throw new Error("Could not find city!")
    }


    return {
        "lat": responseObject[0].lat,
        "lon": responseObject[0].lon
    }

    
}

async function getWeatherData(coordinates) {
    const lat = coordinates.lat;
    const lon = coordinates.lon;

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,windspeed_10m,wind_direction_10m`);

    if (!response.ok) {
        throw new Error("Could not fetch weather data!");
    }

    const totalData = await response.json();
    const currentData = totalData.current;

    const weatherData = {
        "temperature": `${currentData.temperature_2m}°`,
        "humidity" : `${currentData.relative_humidity_2m}%`,
        "windSpeed": `${currentData.windspeed_10m}km/h`,
        "windDirection": currentData.wind_direction_10m,
        "weatherCode": currentData.weather_code
    };

    return weatherData;

}

async function getCurrentTime(coordinates) {
    const lat = coordinates.lat;
    const lon = coordinates.lon;

    const response = await fetch(`https://api.geotimezone.com/public/timezone?latitude=${lat}&longitude=${lon}`);

    if (!response.ok) {
        return 12;
    }

    const responseJSON = await response.json();
    const localTime = responseJSON.current_local_datetime;
    return Number(localTime.slice(11, 13))

}

function updateDisplay(city, currentTime, weatherData){
    displayCity.innerText = city;
    displayTemperature.innerText = weatherData.temperature;
    displayHumidity.innerText = `Humidity: ${weatherData.humidity}`;
    displayWind.innerText = `Wind Speed: ${weatherData.windSpeed}`;
    
    const windDirection = (direction) => {
        if (direction === 360 || direction === 0){
            return "N";
        } else if (direction < 90) {
            return "NE";
        } else if (direction === 90) {
            return "E";
        } else if (direction < 180) {
            return "SE";
        } else if (direction === 180) {
            return "S";
        } else if (direction < 270) {
            return "SW";
        } else if (direction === 270) {
            return "W"
        } else {
            return "NW"
        }
    }

    displayWindDirection.innerText = `Wind Direction: ${windDirection(weatherData.windDirection)}`;
    displayStatus.innerText = weatherCodes[weatherData.weatherCode][0];
    displayEmoji.innerText = weatherCodes[weatherData.weatherCode][1];

    if (currentTime >= 6 && currentTime < 18){
        body.style.background = dayBackgrounds[weatherData.weatherCode];
    } else {
        body.style.background = nightBackgrounds[weatherData.weatherCode];
    }

    displayErrorMessage.innerText = '';
}

function displayError(error) {
    displayErrorMessage.innerText = error;
};




