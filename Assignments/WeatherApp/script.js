const API_KEY = "8e20a52c23e1845eeec9238ea5aac68a";

async function getWeather() {
    const city = document.getElementById("city").value.trim();

    const location = await getGeoLocation(city);

    console.log(location);

    const API_URL = `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${API_KEY}`;

    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        document.getElementById("temp").innerText = `${data.main.temp - 273.14}°C`;
        document.getElementById("weatherIcon").src = `https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png`;
    } catch (error) {
        console.log(error.message);
    };
};


async function getGeoLocation(city) {
    const API_URL = `http://api.openweathermap.org/geo/1.0/direct?q=${city},&limit=1&appid=${API_KEY}`;

    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        const lat = data[0].lat;
        const lon = data[0].lon;

        return { lat, lon };
    } catch (e) {
        console.log(e.message);
    };
};
