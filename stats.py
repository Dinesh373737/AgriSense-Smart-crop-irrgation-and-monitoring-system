from statistics import mean

def summarize(readings):

    temperatures = [float(r["temperature"]) for r in readings]
    humidities = [float(r["humidity"]) for r in readings]
    soil = [float(r["soil"]) for r in readings]
    flow = [float(r["flow"]) for r in readings]

    latest = readings[0]
    oldest = readings[-1]

    soil_trend = latest["soil"] - oldest["soil"]
    temp_trend = latest["temperature"] - oldest["temperature"]

    return {

        "avg_temperature": mean(temperatures),

        "avg_humidity": mean(humidities),

        "avg_soil": mean(soil),

        "avg_flow": mean(flow),

        "latest": latest,

        "soil_trend": soil_trend,

        "temperature_trend": temp_trend

    }