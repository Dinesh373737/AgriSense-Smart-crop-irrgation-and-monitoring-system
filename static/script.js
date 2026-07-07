// ================= API URL =================
let API_URL = "";
let HISTORY_URL = "";
let WEATHER_API_KEY = "";
async function loadConfig() {

    const response = await fetch("/config");

    const config = await response.json();

    API_URL = config.apiUrl;

    HISTORY_URL = config.historyUrl;

    WEATHER_API_KEY = config.weatherApiKey;

}

// ================= Variables =================

let temperature = 0;
let humidity = 0;
let soil = 0;
let flow = 20;          // Temporary sample value
let pump = "OFF";       // Temporary sample value

let weather = "Loading...";
let rainProbability = 0;


// ================= Weather API =================

async function getWeather() {

    const apiKey = os.getenv("WEATHER_API_KEY");

    const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=Bangalore&days=1`
    );

    const data = await response.json();

    weather = data.current.condition.text;

    rainProbability =
        data.forecast.forecastday[0].day.daily_chance_of_rain;

    document.getElementById("weather").innerHTML = weather;
    document.getElementById("rain").innerHTML =
        rainProbability + "%";
}




// ================= Fetch AWS Sensor Data =================

async function fetchSensorData() {

    try {

        const response = await fetch(API_URL);
        const data = await response.json();

        temperature = data.temperature;
        humidity = data.humidity;

        // Convert raw ADC soil value to %
        soil = ((2400 - data.soil) / (2400 - 500)) * 100;

        if (soil < 0) soil = 0;
        if (soil > 100) soil = 100;

        soil = Number(soil.toFixed(0));


        // ---------- Update Cards ----------

        document.getElementById("temperature").innerHTML =
            temperature + " °C";

        document.getElementById("humidity").innerHTML =
            humidity + " %";

        document.getElementById("soil").innerHTML =
            soil + " %";

        document.getElementById("flow").innerHTML =
            flow + " L/min";


        // ---------- Soil Color ----------

        let soilElement = document.getElementById("soil");

        if (soil < 35) {
            soilElement.style.color = "red";
        }
        else if (soil <= 60) {
            soilElement.style.color = "orange";
        }
        else {
            soilElement.style.color = "lightgreen";
        }


        // ---------- Pump Color ----------

        let pumpElement = document.getElementById("pump");

        pumpElement.innerHTML = pump;

        if (pump === "ON") {
            pumpElement.style.color = "lightgreen";
        }
        else {
            pumpElement.style.color = "red";
        }


        // ---------- ET Calculation ----------

        let et = (temperature * (100 - humidity)) / 1000;

        let etDay = (et * 24).toFixed(2);

        document.getElementById("et").innerHTML =
            etDay + " mm/day";


        // ---------- TTD Calculation ----------

        let moistureLossRate = et * 2;

        let ttd =
            ((soil - 35) / moistureLossRate).toFixed(1);

        document.getElementById("ttd").innerHTML =
            ttd + " hours";


        // ---------- Recommendation ----------

        let recommendation;

        if (soil < 35) {

            recommendation = `
            IRRIGATION REQUIRED <br><br>

            Reason:<br>
            Soil Moisture = ${soil}%<br>
            Rain Probability = ${rainProbability}%<br>
            TTD = ${ttd} hours
            `;

        }
        else {

            recommendation = `
            NO IRRIGATION REQUIRED <br><br>

            Reason:<br>
            Soil Moisture = ${soil}%<br>
            Rain Probability = ${rainProbability}%<br>
            TTD = ${ttd} hours
            `;
        }

        document.getElementById("recommendation").innerHTML =
            recommendation;

    }

    catch (error) {

        console.log(error);

    }

}



setInterval(fetchSensorData, 10000);


// ================= Last Updated =================

let now = new Date();

document.getElementById("time").innerHTML =
    now.toLocaleString();


// ================= Charts =================



async function loadHistory() {

    const response = await fetch(HISTORY_URL);

    const history = await response.json();

    history.reverse();

    let labels = [];
    let tempHistory = [];
    let soilHistory = [];
    let flowHistory = [];

    history.forEach(item => {

        let time = new Date(item.timestamp * 1000);

        labels.push(
            time.getHours() + ":" +
            String(time.getMinutes()).padStart(2, "0")
        );

        tempHistory.push(item.temperature);
        soilHistory.push(item.soil);
        flowHistory.push(item.flow);

    });

    // Temperature Chart
    new Chart(document.getElementById("tempChart"), {

        type: "line",

        data: {

            labels: labels,

            datasets: [{
                label: "Temperature (°C)",
                data: tempHistory,
                borderColor: "cyan",
                tension: 0.4
            }]
        }

    });


    // Soil Chart
    new Chart(document.getElementById("soilChart"), {

        type: "line",

        data: {

            labels: labels,

            datasets: [{
                label: "Soil Moisture (%)",
                data: soilHistory,
                borderColor: "orange",
                tension: 0.4
            }]
        }

    });


    // Flow Chart
    new Chart(document.getElementById("flowChart"), {

        type: "bar",

        data: {

            labels: labels,

            datasets: [{
                label: "Flow Rate (L/min)",
                data: flowHistory,
                backgroundColor: "lightgreen"
            }]
        }

    });

}

async function initializeDashboard(){

    await loadConfig();

    await getWeather();

    await fetchSensorData();

    await loadHistory();

    setInterval(fetchSensorData,10000);

}

initializeDashboard();

async function generateAI(){

    const crop =
        document.getElementById("crop").value;

    const stage =
        document.getElementById("stage").value;

    const response = await fetch(

        "http://127.0.0.1:5000/recommend",

        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                crop:crop,

                stage:stage

            })

        }

    );

    const data = await response.json();

    document.getElementById("aiResponse").innerHTML = `

<b>🌱 Crop Health:</b> ${data.health}<br><br>

<b>💧 Water Stress:</b> ${data.stress}<br><br>

<b>🚰 Recommendation:</b><br>

${data.recommendation}<br><br>

<b>📝 Reason:</b><br>

${data.reason}<br><br>

<b>💦 Water Saving:</b>

${data.waterSaving}<br><br>

<b>🎯 Confidence:</b>

${data.confidence}

`;

}