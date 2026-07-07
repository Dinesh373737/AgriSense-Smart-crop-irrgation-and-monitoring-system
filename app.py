from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
app = Flask(__name__)

CORS(app)
from flask import Flask, request, jsonify

from ai_engine import generate_recommendation
load_dotenv()  # Load environment variables from .env file
app = Flask(__name__)

@app.route("/config")
def config():

    return jsonify({

        "apiUrl": os.getenv("API_URL"),

        "historyUrl": os.getenv("HISTORY_URL"),

        "weatherApiKey": os.getenv("WEATHER_API_KEY")

    })
@app.route("/recommend", methods=["POST"])
def recommend():

    data = request.get_json()

    crop = data.get("crop")

    stage = data.get("stage")

    response = generate_recommendation(
        crop,
        stage
    )

    return jsonify(response)


from flask import render_template
@app.route("/")
def home():
    return render_template("index.html")


if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )