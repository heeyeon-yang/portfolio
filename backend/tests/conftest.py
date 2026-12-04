import importlib.util
from pathlib import Path

import boto3
import pytest
from moto import mock_aws

BACKEND = Path(__file__).resolve().parents[1]
REGION = "ap-northeast-2"
TABLE = "portfolio-stats"
BUCKET = "portfolio-heeyeon-private"
KEY = "resume/Resume_Heeyeon_Yang.pdf"


@pytest.fixture
def aws(monkeypatch):
    """Fake DynamoDB table and private bucket, shaped like the real ones."""
    monkeypatch.setenv("AWS_DEFAULT_REGION", REGION)
    monkeypatch.setenv("AWS_ACCESS_KEY_ID", "testing")
    monkeypatch.setenv("AWS_SECRET_ACCESS_KEY", "testing")
    monkeypatch.setenv("TABLE_NAME", TABLE)
    monkeypatch.setenv("BUCKET_NAME", BUCKET)
    monkeypatch.setenv("OBJECT_KEY", KEY)

    with mock_aws():
        table = boto3.resource("dynamodb", region_name=REGION).create_table(
            TableName=TABLE,
            KeySchema=[{"AttributeName": "id", "KeyType": "HASH"}],
            AttributeDefinitions=[{"AttributeName": "id", "AttributeType": "S"}],
            BillingMode="PAY_PER_REQUEST",
        )
        s3 = boto3.client("s3", region_name=REGION)
        s3.create_bucket(Bucket=BUCKET, CreateBucketConfiguration={"LocationConstraint": REGION})
        s3.put_object(Bucket=BUCKET, Key=KEY, Body=b"%PDF-1.4 test")
        yield {"table": table, "s3": s3}


def load_handler(name):
    # Both functions use lambda_function.py, so load each one under its own module name.
    path = BACKEND / name / "lambda_function.py"
    spec = importlib.util.spec_from_file_location(f"{name}_lambda", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


@pytest.fixture
def visitor_counter(aws):
    return load_handler("visitor_counter")


@pytest.fixture
def resume_download(aws):
    return load_handler("resume_download")


def http_event(method):
    return {"requestContext": {"http": {"method": method}}}
