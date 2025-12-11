function getWeather() {
  const city = document.getElementById("city").value;
  const resultBox = document.getElementById("result-box");

  document.getElementById("result").innerHTML = "Loading...";
  resultBox.style.display = "block";

  // STEP 1: City → Coordinates
  const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;

  fetch(geoURL)
    .then(response => response.json())
    .then(geoData => {

      if (!geoData.results) {
        document.getElementById("result").innerHTML = "City not found!";
        return;  // stop here
      }

      const lat = geoData.results[0].latitude;
      const lon = geoData.results[0].longitude;

      // STEP 2: Weather API
      const weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

      return fetch(weatherURL);
    })
    .then(response => {
      if (!response) return;  // if city not found
      return response.json();
    })
    .then(weatherData => {
      if (!weatherData) return;
       console.log(weatherData);

      const w = weatherData.current_weather;

      document.getElementById("result").innerHTML = `
        <b>Temperature:</b> ${w.temperature}°C<br>
        <b>Wind Speed:</b> ${w.windspeed} km/h<br>
        <b>Time:</b> ${w.time}
      `;
    })
    .catch(error => {
      console.error(error);
      document.getElementById("result").innerHTML = "Error fetching data!";
    });
}
