const API_KEY = "03301d838d9142e79c0141858250212";

const cityInput = document.getElementById("cityInput");
const suggestionsList = document.getElementById("suggestions");
const weatherCard = document.getElementById("weatherCard");

const loc = document.getElementById("location");
const icon = document.getElementById("icon");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");

/* Debounce function */
let timer;
function debounce(func, delay) {
  clearTimeout(timer);
  timer = setTimeout(func, delay);
}

/* Auto Suggest City Search */
cityInput.addEventListener("input", () => {
  const query = cityInput.value.trim();
  if (query.length < 2) {
    suggestionsList.style.display = "none";
    return;
  }

  debounce(() => searchCity(query), 300);
});

function searchCity(query) {
  fetch(`https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${query}`)
    .then(res => res.json())
    .then(data => {
      suggestionsList.innerHTML = "";
      if (!data.length) {
        suggestionsList.style.display = "none";
        return;
      }

      data.forEach(city => {
        const item = document.createElement("li");
        item.textContent = `${city.name}, ${city.country}`;
        item.onclick = () => selectCity(city.name);
        suggestionsList.appendChild(item);
      });

      suggestionsList.style.display = "block";
    });
}

/* Selecting a city */
function selectCity(city) {
  cityInput.value = city;
  suggestionsList.style.display = "none";
  fetchWeather(city);
}

/* Fetch Weather */
function fetchWeather(city) {
  fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`)
    .then(res => res.json())
    .then(data => {
      weatherCard.style.display = "block";

      loc.textContent = `${data.location.name}, ${data.location.country}`;
      icon.src = "https:" + data.current.condition.icon;
      temp.textContent = data.current.temp_c + "°C";
      condition.textContent = data.current.condition.text;

      humidity.textContent = data.current.humidity + "%";
      wind.textContent = data.current.wind_kph + " km/h";
      pressure.textContent = data.current.pressure_mb + " mb";
      visibility.textContent = data.current.vis_km + " km";

      applyBackground(data.current.temp_c, data.current.is_day);
    });
}

/* Dynamic Background by Temperature */
function applyBackground(temp, isDay) {
  if (!isDay) {
    document.body.style.background =
      "linear-gradient(135deg, #0f2027, #203a43, #2c5364)";
  } else if (temp >= 30) {
    document.body.style.background =
      "linear-gradient(135deg, #ff6a00, #ee0979)";
  } else if (temp >= 20) {
    document.body.style.background =
      "linear-gradient(135deg, #36d1dc, #5b86e5)";
  } else {
    document.body.style.background =
      "linear-gradient(135deg, #89f7fe, #66a6ff)";
  }
}
