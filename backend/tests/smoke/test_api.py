"""Checks the deployed API. Run with: API_URL=https://... pytest -m smoke

Only GET and CORS preflight requests are sent, so the visitor and
download counts on the live site do not change.
"""
import json
import os
import urllib.request

import pytest

pytestmark = pytest.mark.smoke

API_URL = os.environ.get("API_URL", "").rstrip("/")
ORIGIN = os.environ.get("SITE_ORIGIN", "https://heeyeon-yang.cloud")


@pytest.fixture(autouse=True)
def need_api_url():
    if not API_URL:
        pytest.skip("API_URL is not set")


def request(method, path, headers=None):
    req = urllib.request.Request(f"{API_URL}{path}", method=method, headers=headers or {})
    with urllib.request.urlopen(req, timeout=10) as resp:
        return resp.status, {k.lower(): v for k, v in resp.headers.items()}, resp.read()


def test_get_visitors_returns_counts():
    status, headers, body = request("GET", "/visitors", {"Origin": ORIGIN})
    data = json.loads(body)

    assert status == 200
    assert isinstance(data["visitors"], int)
    assert isinstance(data["downloads"], int)
    assert headers.get("access-control-allow-origin") == ORIGIN


@pytest.mark.parametrize("path", ["/visitors", "/resume"])
def test_cors_preflight_allows_site(path):
    status, headers, _ = request(
        "OPTIONS",
        path,
        {"Origin": ORIGIN, "Access-Control-Request-Method": "POST"},
    )
    assert status in (200, 204)
    assert headers.get("access-control-allow-origin") == ORIGIN
