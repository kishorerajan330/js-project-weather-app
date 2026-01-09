const api =
  "https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}";
const apiKey = "34c3a4c7c908aba4096f87a4efc3b8a5";
const form = document.querySelector(".form");
const input = document.querySelector(".input");
const name = document.querySelector(".name");
const temp = document.querySelector(".temp");
const desc = document.querySelector(".desc");
const windspeed = document.querySelector(".windSpeed");

form.addEventListener("submit", inputfunc);
function inputfunc(event) {
  event.preventDefault();
  const words = document.querySelector(".input").value;
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${words}&appid=${apiKey}`
  )
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      console.log(data);

      const cityname = data.name;
      const temperature = data.main.temp;
      const description = data.weather[0].description;
      const windspeeddata = data.wind.speed;

      name.innerHTML = `City Name: ${cityname}`;
      temp.innerHTML = `Temperature: ${temperature}`;
      desc.innerHTML = `Description: ${description}`;
      windspeed.innerHTML = `Wind Speed: ${windspeeddata}`;
    });
}
