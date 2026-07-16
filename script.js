const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        getWeather();
    }
});

async function getWeather(){

    const city = cityInput.value.trim();

    if(city === ""){
        weatherResult.innerHTML = `
            <p class="error">⚠ Please enter a city name.</p>
        `;
        return;
    }

    weatherResult.innerHTML = `
        <p class="loading">⏳ Loading weather data...</p>
    `;

    try{

        const response = await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        if(!response.ok){
            throw new Error("Unable to fetch weather data");
        }

        const data = await response.json();

        const current = data.current_condition[0];

        weatherResult.innerHTML = `
            <h2>📍 ${city.toUpperCase()}</h2>

            <p>
                <strong>🌡 Temperature:</strong>
                ${current.temp_C} °C
            </p>

            <p>
                <strong>💧 Humidity:</strong>
                ${current.humidity} %
            </p>

            <p>
                <strong>🌬 Wind Speed:</strong>
                ${current.windspeedKmph} km/h
            </p>

            <p>
                <strong>☁ Condition:</strong>
                ${current.weatherDesc[0].value}
            </p>

            <p>
                <strong>🧭 Feels Like:</strong>
                ${current.FeelsLikeC} °C
            </p>
        `;

    }catch(error){

        weatherResult.innerHTML = `
            <p class="error">
                ❌ Failed to fetch weather data.
                Please try again.
            </p>
        `;
    }
}