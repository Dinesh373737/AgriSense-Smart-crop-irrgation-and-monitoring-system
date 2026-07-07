// ---------- Sample History Data ----------

let labels = ["8 AM", "10 AM", "12 PM", "2 PM"];

let tempHistory = [25, 27, 29, 28];

let soilHistory = [60, 58, 55, 52];

let flowHistory = [0, 10, 20, 15];


// ---------- Temperature Chart ----------

new Chart(document.getElementById("tempChart"), {

    type: "line",

    data: {

        labels: labels,

        datasets: [{
            label: "Temperature (°C)",
            data: tempHistory,
            borderColor: "cyan",
            backgroundColor: "transparent",
            tension: 0.4
        }]
    },

    options: {

        plugins: {
            legend: {
                labels: {
                    color: "white"
                }
            }
        },

        scales: {

            x: {
                ticks: {
                    color: "white"
                }
            },

            y: {
                ticks: {
                    color: "white"
                }
            }

        }

    }

});


// ---------- Soil Moisture Chart ----------

new Chart(document.getElementById("soilChart"), {

    type: "line",

    data: {

        labels: labels,

        datasets: [{
            label: "Soil Moisture (%)",
            data: soilHistory,
            borderColor: "orange",
            backgroundColor: "transparent",
            tension: 0.4
        }]
    },

    options: {

        plugins: {
            legend: {
                labels: {
                    color: "white"
                }
            }
        },

        scales: {

            x: {
                ticks: {
                    color: "white"
                }
            },

            y: {
                ticks: {
                    color: "white"
                }
            }

        }

    }

});


// ---------- Flow Rate Chart ----------

new Chart(document.getElementById("flowChart"), {

    type: "bar",

    data: {

        labels: labels,

        datasets: [{
            label: "Flow Rate (L/min)",
            data: flowHistory,
            backgroundColor: "lightgreen"
        }]
    },

    options: {

        plugins: {
            legend: {
                labels: {
                    color: "white"
                }
            }
        },

        scales: {

            x: {
                ticks: {
                    color: "white"
                }
            },

            y: {
                ticks: {
                    color: "white"
                }
            }

        }

    }

});