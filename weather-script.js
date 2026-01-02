const apiKey = '48a1f17138fe98ef6ee36c2716bcedea';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';
const searchBox = document.querySelector('.searching');
const searchBtn = document.querySelector('.searchbutton');
const weatherIcon = document.querySelector('.weather-icon');
const cardbg = document.querySelector('.card');

async function checkweather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if(response.status == 404){
        document.querySelector('.error').style.display ='block';
        document.querySelector('.weather').style.display ='none';
    }else{

         let data = await response.json();
   

    document.querySelector('.city').innerHTML = data.name;
        document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + '°C';
            document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
                document.querySelector('.wind').innerHTML = data.wind.speed + 'km/h';


        if(data.weather[0].main == 'Clouds'){
            weatherIcon.src = 'images/clouds.png';
             cardbg.className = 'card clouds-bg';
        }
         else if(data.weather[0].main == 'Clear'){
            weatherIcon.src = 'images/clear.png';
            cardbg.className = 'card clear-bg';
        } 
        else if(data.weather[0].main == 'Drizzle'){
            weatherIcon.src = 'images/drizzle.png';
             cardbg.className = 'card drizzle-bg';
        } 
        else if(data.weather[0].main == 'Mist'){
            weatherIcon.src = 'images/mist.png';
             cardbg.className = 'card mist-bg';
        } 
        else if(data.weather[0].main == 'Rain'){
            weatherIcon.src = 'images/rain.png';
            cardbg.className = 'card rain-bg';
        } 
        else if(data.weather[0].main == 'Snow'){
            weatherIcon.src = 'images/snow.png';
            cardbg.className = 'card snow-bg';
        } 

    
     document.querySelector('.weather').style.display = "block";
          document.querySelector('.error').style.display = "none";

     

    }
   
}

searchBtn.addEventListener('click' , () => {
    checkweather(searchBox.value);
    
})





