const apikey = "64d2c406c5011c21523f66f35a89a01d"; 

// Elementos do DOM
const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search");

const cityElement = document.querySelector("#city");
const tempElement = document.querySelector("#temperature span");
const descElement = document.querySelector("#description");
const weatherIconElement = document.querySelector("#weather-icon");
const countryElement = document.querySelector("#country");
const umidityElement = document.querySelector("#umidity span");
const windElement = document.querySelector("#wind span");

const weatherContainer = document.querySelector("#weather-data");
const errorContainer = document.querySelector("#error-message");
const loader = document.querySelector("#loader");


const getWeatherData = async (city) => {
  const apiweatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}&lang=pt_br`;
  const res = await fetch(apiweatherURL);
  const data = await res.json();
  return data;
};


const showWeatherData = async (city) => {
  try {
    // Mostra loader
    loader.classList.remove("hide");
    weatherContainer.classList.add("hide");
    errorContainer.classList.add("hide");

    const data = await getWeatherData(city);

    if (data.cod !== 200) {
      errorContainer.classList.remove("hide");
      loader.classList.add("hide");
      return;
    }

   
    cityElement.innerText = data.name;
    tempElement.innerText = parseInt(data.main.temp);
    descElement.innerText = data.weather[0].description;
    weatherIconElement.setAttribute(
      "src",
      `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`
    );
  
    countryElement.setAttribute(
      "src",
      `https://flagcdn.com/w80/${data.sys.country.toLowerCase()}.png`
    );
    umidityElement.innerText = `${data.main.humidity}%`;
    windElement.innerText = `${data.wind.speed} km/h`;

    // Mostra o container com os dados
    weatherContainer.classList.remove("hide");
    loader.classList.add("hide");
  } catch (error) {
    console.error(error);
    errorContainer.classList.remove("hide");
    loader.classList.add("hide");
  }
};


searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) showWeatherData(city);
});


const suggestionButtons = document.querySelectorAll("#suggestions button");
suggestionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const city = btn.textContent.trim();
    showWeatherData(city);
  });
});
