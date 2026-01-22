let apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="
let apiKey="6d5b031bb8e78ab2d523f45f1d471e12"
let temp=document.getElementById("temp")
let city=document.getElementById("city")
let humidity=document.getElementById("dh")
let wind=document.getElementById("dw")
let search=document.querySelector(".search input")
let btn=document.getElementById("btn")
async function checkweather(cityy){
    
    let response= await fetch(apiUrl + cityy +`&appid=${apiKey}`)
    let data=await response.json()
    console.log(data)
    temp.innerHTML= Math.round (data.main.temp) + "°C";
    humidity.innerHTML=data.main.humidity + "%";
    city.innerHTML=data.name;
    wind.innerHTML=data.wind.speed + " km/h";
}

btn.addEventListener("click", ()=>{
    checkweather(search.value)

})