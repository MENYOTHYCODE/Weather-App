    const apiKey = "f0f647175b7efcac7f8a5eb5af78aa7f"; // Replace with your OpenWeatherMap API key
    const appBody = document.getElementById("appBody");
    const searchBtn = document.getElementById("searchBtn");
    const geoBtn = document.getElementById("geoBtn");
    const cityInput = document.getElementById("cityInput");
    const weatherResult = document.getElementById("weatherResult");

    function updateWeatherUI(description){
        const lowerDesc = description.toLowerCase();
        let iconClass = "wi wi-day-sunny";


        if (lowerDesc.includes("clear")) {
            appBody.className = "flex items-center justify-center min-h-screen bg-gradient-to-br from-yellow-200 to-orange-400";
            iconClass = "wi wi-day-sunny";
        }else if (lowerDesc.includes("cloud")){
            appBody.className = "flex items-center justify-center min-h-screen bg-gradient-to-br from-yellow-200 to-orange-400";
            iconClass = "wi wi-cloudy";
        } else if (lowerDesc.includes("rain") || lowerDesc.includes("drizzle")){
            appBody.className = "flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-400 to-blue-800";
            iconClass = "wi wi-rain";
        } else if (lowerDesc.includes("storm") || lowerDesc.includes("thunder")){
            appBody.className = "flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-700 to-blue-900";
            iconClass = "wi wi-thunderstorm";
        } else if (lowerDesc.includes("snow")){
            appBody.className = "flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-white";
            iconClass = "wi wi-snow";
 
        } else if (lowerDesc.includes("mist") || lowerDesc.includes("fog")){
            appBody.className = "flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-200 to-gray-400";
            iconClass = "wi wi-fog";
        }

        return iconClass;
    }

    // Fetch weather by city
    async function getWeather(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      await fetchWeather(url);
    }

    // Fetch weather by coordinates 
    async function getWeatherByCoords(lat, lon) {
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
      await fetchWeather(url);
    }

    // Main fetch 
    async function fetchWeather(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error("City not found");
            const data = await response.json();
            weatherResult.innerHTML = `<p class="text-white animate-pulse">Loading weather...</p>`;


            const { name, main, weather} = data;
            const description = weather[0].description;
            const iconClass = updateWeatherUI(description);

            weatherResult.innerHTML = `
            <div class="mt-4 bg-white/20 rounded-lg p-4 animate-fadeIn">
                <i class="${iconClass} weather-icon block mx-auto mb-3"></i>
                <h2 class="text-2xl font-semibold">${name}</h2>
                <p class="text-xl mt-2 capitalize">${description}</p>
                <p class="text-4xl font-bold mt-2">${main.temp}°C</p>
                <p class="text-sm mt-2">Humidity: ${main.humidity}% | Feels like: ${main.feels_like}°C</p>
            </div>
            `;
        } catch (error) {
            weatherResult.innerHTML = `<p class="text-red-200 mt-4">${error.message}</p>`;
        }
    }

    // Events
    searchBtn.addEventListener("click", () => {
        const city = cityInput.value.trim();
        if (city) getWeather(city);
    });

    cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();
        if (city) getWeather (city)
    }
    });

    geoBtn.addEventListener("click", () => {
      if (navigator.geolocation) {
        geoBtn.textContent = "📡 Locating...";
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            getWeatherByCoords(latitude, longitude);
            geoBtn.textContent = "📍Use My Location";
          },
          () => {
            weatherResult.innerHTML = `<p class="text-red-200 mt-4">Location access denied.</p>`;
            geoBtn.textContent = "📍Use My Location";
          }
        );
      } else {
        weatherResult.innerHTML = `<p class="text-red-200 mt-4">Geolocation not supported.</p>`;
      }
    });
