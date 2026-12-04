import json
from urllib.parse import parse_qs, urlparse

from conftest import BUCKET, KEY, http_event


def call(module):
    resp = module.lambda_handler(http_event("POST"), None)
    assert resp["statusCode"] == 200
    return json.loads(resp["body"])


def test_returns_presigned_url_for_private_pdf(resume_download):
    url = urlparse(call(resume_download)["url"])
    query = parse_qs(url.query)

    assert url.netloc == f"{BUCKET}.s3.ap-northeast-2.amazonaws.com"
    assert url.path == f"/{KEY}"
    assert query["X-Amz-Expires"] == ["300"]
    assert query["response-content-disposition"] == ['attachment; filename="Resume_Heeyeon_Yang.pdf"']


def test_counts_each_download(resume_download, aws):
    assert call(resume_download)["downloads"] == 1
    assert call(resume_download)["downloads"] == 2
    item = aws["table"].get_item(Key={"id": "resume_downloads"})["Item"]
    assert int(item["hit_count"]) == 2


def test_does_not_touch_visitor_count(resume_download, aws):
    call(resume_download)
    assert "Item" not in aws["table"].get_item(Key={"id": "visitors"})
