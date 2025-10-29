const inputFeild = document.getElementById("city-input");
const searchButton = document.getElementById("search-btn");
const cityName = document.querySelector(".city");
const temperature = document.querySelector(".temp");
const humiditys = document.querySelector(".humidity");
const desp = document.querySelector(".condition");
const apiKey = "db96811aefb270716f5da4009b15ed80";

searchButton.addEventListener("click", async event => {
    event.preventDefault();
    const city = inputFeild.value;
    if(city) {
        const weatherData = await fetchWeatherData(city);
        displayWeatherInfo(weatherData);
        inputFeild.value = "";
    }else {
        displayError("Please enter a city name");
    }
    

});

async function fetchWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`

    const response = await fetch(apiUrl);
    // console.log(response);
    if(!response.ok) {
       throw new Error("City not found");
    }

    return await response.json();
   
};

function displayWeatherInfo(data) {
    const {
        name: city,
        main:{temp, humidity},
        weather: [{description, id}] 
    } = data

    cityName.textContent = city;
    temperature.textContent = (temp - 273.15).toFixed(1) + "°C";
    humiditys.textContent = humidity;
    desp.textContent = description;
    console.log(data);
}

function displayError(message) {
    alert(message);
}


