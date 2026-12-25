const apiKey = "f000f5ce73dc69b01719d1697d8dc52d"
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`

let searchBox = document.querySelector("#input")
let btn = document.querySelector("#btn")


btn.addEventListener("click",(e)=>{
  e.preventDefault()
  checkWeather(searchBox.value)
  searchBox.value = ""
})


async function checkWeather(loc){
  const response = await fetch(apiUrl+loc+`&appid=${apiKey}`)

  if(response.status == 404){
    document.querySelector(".error").style.display = "block"
    document.querySelector(".weather").style.display = "none"
  }else{
    let data = await response.json()

  let city = document.querySelector(".city")
  let temp = document.querySelector(".temp")
  let humidity = document.querySelector(".humidity")
  let wind = document.querySelector(".wind")
  let weatherIcon = document.querySelector(".weather-icon")

  city.innerText = data.name
  temp.innerText = Math.round(data.main.temp)+"℃"
  humidity.innerText = data.main.humidity+"%"
  wind.innerText = data.wind.speed+"km/h"

  if(data.weather[0].main == "Clouds"){
    weatherIcon.src = "images/clouds.png"
  }else if(data.weather[0].main == "Clear"){
    weatherIcon.src = "images/clear.png"
  }else if(data.weather[0].main == "Rain"){
    weatherIcon.src = "images/rain.png"
  }else if(data.weather[0].main == "Drizzle"){
    weatherIcon.src = "images/drizzle.png"
  }else if(data.weather[0].main == "Mist"){
    weatherIcon.src = "images/mist.png"
  }

  document.querySelector(".weather").style.display = "block"
  document.querySelector(".error").style.display = "none"
  }

}
