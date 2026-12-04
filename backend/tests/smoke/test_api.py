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
ORIGIN = "https://heeyeon-yang.cloud"
ORIGINS = [ORIGIN, "https://www.heeyeon-yang.cloud"]


@pytest.fixture(autouse=True)
def need_api_url():
    if not API_URL:
        pytest.skip("API_URL is not set")


def request(method, path, headers=None):
    req = urllib.request.Request(f"{API_URL}{path}", method=method, headers=headers or {})
    with urllib.request.urlopen(req, timeout=10) as resp:
        return resp.status, {k.lower(): v for k, v in resp.headers.items()}, resp.read()


@pytest.mark.parametrize("origin", ORIGINS)
def test_get_visitors_returns_counts(origin):
    status, headers, body = request("GET", "/visitors", {"Origin": origin})
    data = json.loads(body)

    assert status == 200
    assert isinstance(data["visitors"], int)
    assert isinstance(data["downloads"], int)
    assert headers.get("access-control-allow-origin") == origin


@pytest.mark.parametrize("origin", ORIGINS)
@pytest.mark.parametrize("path", ["/visitors", "/resume"])
def test_cors_preflight_allows_site(path, origin):
    status, headers, _ = request(
        "OPTIONS",
        path,
        {"Origin": origin, "Access-Control-Request-Method": "POST"},
    )
    assert status in (200, 204)
    assert headers.get("access-control-allow-origin") == origin
