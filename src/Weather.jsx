import { useState , useRef } from "react";
export default function Weather(){
const apiKey = "8631163419035897ef024876456c5cd3"
const apiLink = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q="
const [weatherData,setWeatherData] = useState(false)
const inputRef = useRef();
async function search(city) {
    const myApi = apiLink + city + `&appid=${apiKey}`
    const response = await fetch(myApi);
    const data = await response.json();
    if(city === ""){
    alert("Enter a city")
}
    if(response.status === 404){
        alert("enter a valid city name")
    }
    console.log(data)
    var theWeatherIcon = ""
    if(data.weather[0].main == "Clouds"){
        theWeatherIcon = "/images/clouds.png"
    }
    if(data.weather[0].main == "Clear"){
        theWeatherIcon = "/images/clear.png"
    }
    if(data.weather[0].main == "Drizzle"){
        theWeatherIcon = "/images/drizzle.png"
    }
    if(data.weather[0].main == "Rain"){
        theWeatherIcon = "/images/rain.png"
    }
    if(data.weather[0].main == "Snow"){
        theWeatherIcon = "/images/snow.png"
    }
    if(data.weather[0].main == "Mist"){
        theWeatherIcon = "/images/mist.png"
    }
setWeatherData(
    {
        humidity:data.main.humidity,
        weatherIcon:theWeatherIcon,
        wind:data.wind.speed,
        name:data.name,
temp:data.main.temp,
    })
}
    return(
        <div className="card">
            <div className="search">
<input type="text"
placeholder="Enter a city name"
ref={inputRef}
/>
<button onClick={() =>search(inputRef.current.value)}><i className="fas fa-search"></i></button>
            </div>
            {weatherData ? <>
                        <img src={weatherData.weatherIcon} alt="Weather" className="weather-icon"/>
            <h1>{weatherData.name}</h1>
            <h2>{Math.round(weatherData.temp)}c</h2>
            <div className="details">
                <div className="col">
                    <img src="/images/humidity.png" alt="hum" />
<div>
                        <span>Humidity</span>
                    <span>{weatherData.humidity}%</span>
</div>
                    
                </div>
                <div className="col">
                    <img src="/images/wind.png" alt="wind" />
<div>
                        <span>{Math.round(weatherData.wind)} km/h</span>
                    <span>Wind Speed</span>
</div>
                </div>
            </div>
            </> : <></>} 
        </div>
    )
}