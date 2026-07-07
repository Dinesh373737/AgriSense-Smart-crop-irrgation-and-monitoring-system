import boto3
from boto3.dynamodb.conditions import Key
from config import AWS_REGION, TABLE_NAME, DEVICE_ID

dynamodb = boto3.resource(
    "dynamodb",
    region_name=AWS_REGION
)

table = dynamodb.Table(TABLE_NAME)


def get_latest_readings():

    response = table.query(

        KeyConditionExpression=Key(
            "deviceId"
        ).eq(
            DEVICE_ID
        ),

        ScanIndexForward=False,

        Limit=10

    )

    return response["Items"]