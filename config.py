from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# AWS Configuration
AWS_REGION = os.getenv("AWS_REGION")
MODEL_ID = os.getenv("MODEL_ID")

# DynamoDB Configuration
TABLE_NAME = "IrrigationData"
DEVICE_ID = "ESP32"

# External APIs
API_URL = os.getenv("API_URL")
HISTORY_URL = os.getenv("HISTORY_URL")
WEATHER_API_KEY = os.getenv("WEATHER_API_KEY")

# Manual Weather Configuration
RAIN_PROBABILITY = 40