from dynamodb_client import get_latest_readings
from stats import summarize
from prompt_builder import build_prompt
from bedrock_client import ask_nova

def generate_recommendation(crop, stage):

    readings = get_latest_readings()

    stats = summarize(readings)

    prompt = build_prompt(
        crop,
        stage,
        readings,
        stats
    )

    return ask_nova(prompt)