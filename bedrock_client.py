import boto3
import json
from config import AWS_REGION, MODEL_ID

bedrock = boto3.client(
    "bedrock-runtime",
    region_name=AWS_REGION
)

def ask_nova(prompt):

    response = bedrock.converse(

        modelId=MODEL_ID,

        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "text": prompt
                    }
                ]
            }
        ]

    )

    text = response["output"]["message"]["content"][0]["text"]

    text = (
    text
    .replace("```json", "")
    .replace("```", "")
    .strip()
    )

    return json.loads(text)