import json

from conftest import http_event


def call(module, method):
    resp = module.lambda_handler(http_event(method), None)
    assert resp["statusCode"] == 200
    assert resp["headers"]["Content-Type"] == "application/json"
    return json.loads(resp["body"])


def test_get_on_empty_table_returns_zero(visitor_counter, aws):
    assert call(visitor_counter, "GET") == {"visitors": 0, "downloads": 0}
    assert "Item" not in aws["table"].get_item(Key={"id": "visitors"})


def test_post_adds_one_each_time(visitor_counter):
    assert call(visitor_counter, "POST")["visitors"] == 1
    assert call(visitor_counter, "POST")["visitors"] == 2


def test_get_does_not_change_count(visitor_counter):
    call(visitor_counter, "POST")
    assert call(visitor_counter, "GET")["visitors"] == 1
    assert call(visitor_counter, "GET")["visitors"] == 1


def test_returns_download_count(visitor_counter, aws):
    aws["table"].put_item(Item={"id": "resume_downloads", "hit_count": 7})
    assert call(visitor_counter, "GET")["downloads"] == 7


def test_event_without_method_is_read_only(visitor_counter):
    resp = visitor_counter.lambda_handler({}, None)
    assert json.loads(resp["body"])["visitors"] == 0
