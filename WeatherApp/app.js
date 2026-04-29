let apiKey = "f6483ab8538303e33606cf751428dbe2";

// 🌗 Theme Toggle
document.getElementById("toggleBtn").onclick = function () {
    document.body.classList.toggle("light");

    this.innerText = document.body.classList.contains("light") ? "☀️" : "🌙";
};

// 🔍 Auto Suggestion
document.getElementById("city").addEventListener("input", async function () {

    let city = this.value.trim();
    let country = document.getElementById("country").value;
    let box = document.getElementById("suggestions");

    if (city.length < 2) {
        box.innerHTML = "";
        return;
    }

    let res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city},${country}&limit=5&appid=${apiKey}`
    );

    let data = await res.json();

    box.innerHTML = "";

    data.forEach(place => {
        let div = document.createElement("div");
        div.classList.add("suggestion-item");
        div.innerText = `${place.name}, ${place.country}`;

        div.onclick = function () {
            document.getElementById("city").value = place.name;
            box.innerHTML = "";
        };

        box.appendChild(div);
    });
});

// 🌦️ Weather
document.getElementById("searchBtn").onclick = async function () {

    let city = document.getElementById("city").value.trim();
    let country = document.getElementById("country").value;
    let result = document.getElementById("result");

    if (!city || !country) {
        alert("Enter city and country");
        return;
    }

    result.innerHTML = "Loading... ⏳";

    try {
        let geoRes = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${city},${country}&limit=1&appid=${apiKey}`
        );

        let geoData = await geoRes.json();

        if (geoData.length === 0) {
            result.innerHTML = "❌ City not found";
            return;
        }

        let lat = geoData[0].lat;
        let lon = geoData[0].lon;

        let weatherRes = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        let data = await weatherRes.json();

        result.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <p>🌡️ ${data.main.temp}°C</p>
            <p>☁️ ${data.weather[0].main}</p>
        `;

    } catch (error) {
        result.innerHTML = "Error ❌";
    }
};