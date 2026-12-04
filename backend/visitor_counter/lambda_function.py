import json
import os

import boto3

table = boto3.resource("dynamodb").Table(os.environ["TABLE_NAME"])


def get_count(item_id):
    item = table.get_item(Key={"id": item_id}).get("Item", {})
    return int(item.get("hit_count", 0))


def lambda_handler(event, context):
    method = event.get("requestContext", {}).get("http", {}).get("method", "GET")

    if method == "POST":
        resp = table.update_item(
            Key={"id": "visitors"},
            UpdateExpression="ADD hit_count :inc",
            ExpressionAttributeValues={":inc": 1},
            ReturnValues="UPDATED_NEW",
        )
        visitors = int(resp["Attributes"]["hit_count"])
    else:
        visitors = get_count("visitors")

    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({
            "visitors": visitors,
            "downloads": get_count("resume_downloads"),
        }),
    }
