import json
import os

import boto3
from botocore.config import Config

s3 = boto3.client(
    "s3",
    region_name="ap-northeast-2",
    endpoint_url="https://s3.ap-northeast-2.amazonaws.com",
    config=Config(signature_version="s3v4", s3={"addressing_style": "virtual"}),
)
table = boto3.resource("dynamodb").Table(os.environ["TABLE_NAME"])

BUCKET = os.environ["BUCKET_NAME"]
KEY = os.environ["OBJECT_KEY"]
EXPIRES = 300  # 5 minutes


def lambda_handler(event, context):
    url = s3.generate_presigned_url(
        "get_object",
        Params={
            "Bucket": BUCKET,
            "Key": KEY,
            "ResponseContentDisposition": 'attachment; filename="Resume_Heeyeon_Yang.pdf"',
        },
        ExpiresIn=EXPIRES,
    )

    resp = table.update_item(
        Key={"id": "resume_downloads"},
        UpdateExpression="ADD hit_count :inc",
        ExpressionAttributeValues={":inc": 1},
        ReturnValues="UPDATED_NEW",
    )

    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({
            "url": url,
            "downloads": int(resp["Attributes"]["hit_count"]),
        }),
    }
