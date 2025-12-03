let lat;
let lon;
let toggle = true;
const weatherForm = document.querySelector(".weatherForm");
const forecastBtn = document.getElementById("forecastBtn");
const api ="fed229cd93ac6620c995e425969ebbcb";
const card = document.querySelector(".card");
const cityDisplay = document.querySelector(".cityDis");
const tempDisplay = document.querySelector(".tempDis");
const humDisplay = document.querySelector(".HumDis");
const descDisplay = document.querySelector(".descDis");
const errorDisplay = document.querySelector(".error");
const weatherEmoji = document.querySelector(".weatherEmoji")
const state = document.querySelector(".state");
const windArrow = document.querySelector(".wind-arrow");
const windSpeedDisplay = document.querySelector(".wind-speed");
//------------------------------------------------------------------------------------------------------------------------
getDeviceLocation();

function getDeviceLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(onSuccess, onError);
    } else {
        showError("المتصفح لا يدعم تحديد الموقع");
    }
}
//---------
function onSuccess(position) {
    lat = position.coords.latitude;
    lon = position.coords.longitude;
    fetchWeather(lat, lon);

}
//---------
forecastBtn.addEventListener("click" , event => {
    event.preventDefault();
    if (toggle === true){
        test(lat,lon);
        forecastBtn.textContent = "العودة"
        forecastContainer.style.display = "flex";
         forecastBtn.style.backgroundColor = "red";
        toggle = false;
    }
    else{
        forecastBtn.textContent = "توقعات 5 أيام";
        forecastContainer.style.display = "none";

        forecastBtn.style.backgroundColor = "green";
        fetchWeather(lat, lon);
        toggle = true;
    }

});
//---------
function onError(error) {
    showError("يجب السماح بتحديد الموقع لعرض طقس مدينتك");
}
//---------
async function fetchWeather(lat, lon) {
    try {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api}&units=metric&lang=ar`;
        const response = await fetch(apiUrl);
    
        if (!response.ok) {
            throw new Error("لم يتم العثور على البيانات");
        }

        const data = await response.json();
        console.log(data);

        displayWeatherInfo(data);

    } catch (error) {
        showError(error.message);
    }
}


function displayWeatherInfo(data) {
    const{name: city,
        main: {temp, humidity},
        weather: [{description, id}],
        wind: {deg , speed}
    } = data
    cityDisplay.textContent = "مدينتك:  "+city;
    tempDisplay.textContent = Math.round(temp)+"°C " +": "+ "درجة الحرارة" ;
    humDisplay.textContent = "الرطوبة: " + humidity + "%";
    descDisplay.textContent = description;
    weatherEmoji.textContent = getEmoji(id);
    const speedKmh = Math.round(speed * 3.6); 
    windSpeedDisplay.textContent = `${speedKmh} km/h`;
    const windAngle = deg;
    
    windArrow.style.transform = `rotate(${windAngle}deg)`;
    card.style.display = "flex"; 

}
function getEmoji(id){
    switch(true){
        case(id >=200 && id < 202):
        return "🌦️";
        case(id >=202 && id <300):
        return "⛈️";
        case(id >=300 && id<600):
        return "🌧️";
        case(id > 800):
        return "⛅";
        case(id ==800):
        return "☀️";

    }
}
const forecastContainer = document.querySelector(".forecast-container");
async function test(lat, lon) {
    const apiKey = "fed229cd93ac6620c995e425969ebbcb";
    // لاحظ تغيير weather إلى forecast
    const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=ar`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        console.log(data); // انظر للكونسول لترى الـ 40 عنصر
     
        const dailyForecasts = data.list.filter(item => item.dt_txt.includes("12:00:00"));

        console.log("توقعات الـ 5 أيام القادمة:", dailyForecasts);
      
         displayForecast(dailyForecasts);

    } catch (error) {
        console.log("Error fetching forecast:", error);
    }
}
function displayForecast(dailyForecasts) {
    // 1. تنظيف الحاوية (عشان ما تتكرر البطاقات لو ضغطت الزر مرتين)
    forecastContainer.innerHTML = "";

    // 2. اللوب (Loop) لإنشاء بطاقة لكل يوم
    dailyForecasts.forEach(day => {
        // تحويل التاريخ إلى اسم يوم (السبت، الأحد...)
        const date = new Date(day.dt * 1000).toLocaleDateString("ar-SA", {weekday: 'long'});
        const temp = Math.round(day.main.temp) + "°C";
        const desc = day.weather[0].description;
        const emoji = getEmoji(day.weather[0].id); // دالة الايموجي

        // إنشاء كود HTML للبطاقة
        const cardHTML = `
            <div class="forecast-card">
                <div class="forecast-date">${date}</div>
                <div class="weatherEmoji" style="font-size: 40px;">${emoji}</div>
                <div class="forecast-temp">${temp}</div>
                <div class="forecast-desc">${desc}</div>
            </div>
        `;

        // إضافة البطاقة للصفحة
        forecastContainer.innerHTML += cardHTML;
        card.style.display = "none"; 
    });
}
function showError(message) {
    const errorDisplay = document.querySelector(".error");
    errorDisplay.textContent = message;
    errorDisplay.style.display = "block";
}
