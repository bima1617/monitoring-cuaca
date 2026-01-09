const apiKey = "YOUR_API_KEY";

function getWeather() {
    const city = document.getElementById("city").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("name").innerText = data.name;
            document.getElementById("temp").innerText = data.main.temp;
            document.getElementById("desc").innerText = data.weather[0].description;
            document.getElementById("humidity").innerText = data.main.humidity;
            document.getElementById("wind").innerText = data.wind.speed;
        })
        .catch(() => alert("Kota tidak ditemukan"));
}
