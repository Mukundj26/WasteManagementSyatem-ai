"""Run from the source root. No board, real coordinates or model service required."""

import os, tempfile, secrets, json
from pathlib import Path
from unittest.mock import patch
from fastapi.testclient import TestClient
import httpx

root = Path.cwd()
with tempfile.TemporaryDirectory() as tmp:
    os.environ.update(DEMO="1", DATABASE_URL="sqlite:///" + tmp + "/db")
    os.chdir(tmp)
    Path("metrics.json").write_bytes((root / "metrics.json").read_bytes())
    from main import app, engine

    def client(role):
        x = TestClient(app, headers={"X-WasteWise": "1"})
        assert x.post("/api/v1/auth/demo", json={"role": role}).is_success
        return x

    c, a, w = map(client, ["Citizen", "Admin", "Collector"])
    pt = dict(lat=18.52, lon=73.85, accuracy=9)
    gps = "/api/v1/gps"
    assert c.post(gps, json=pt).status_code == 403 and c.get(gps).status_code == 403
    assert w.post(gps, json=pt).is_success and a.get(gps).json()[0]["lat"] == 18.52
    assert w.post(gps + "/stop").is_success and not a.get(gps).json()
    token = secrets.token_hex(32)
    Path("data/B101.json").write_text(json.dumps(dict(empty=90, full=10, token=token)))
    endpoint = "/api/v1/sensor"
    payload = dict(bin=101, cm=30)
    assert c.post(endpoint, json=payload).status_code == 403
    assert (
        c.post(
            endpoint, json=payload, headers={"Authorization": "Bearer " + token}
        ).json()["fill"]
        == 75
    )
    assert a.post("/api/v1/actions/advance", json={"id": 6}).is_success
    assert a.get("/api/v1/state").json()["bins"][0]["fill"] == 75
    url = "/api/v1/chat"
    q = {"lang": 2, "text": "बॅटरी"}
    with patch("integrations.httpx.post", side_effect=httpx.ConnectError("offline")):
        answer = c.post(url, json=q).json()
        assert not answer["generated"] and "बॅटरी" in answer["text"]
    with patch(
        "integrations.httpx.post",
        return_value=httpx.Response(
            200,
            request=httpx.Request("POST", "http://localhost"),
            json={"message": {"content": "test"}},
        ),
    ) as call:
        assert c.post(url, json=q).json()["generated"]
        assert "Marathi" in call.call_args.kwargs["json"]["messages"][0]["content"]
    os.chdir(root)
    res = c.post(
        "/api/v1/detect", files={"image": Path("examples/pair.jpg").read_bytes()}
    )
    assert [x["label"] for x in res.json()["items"]] == ["bottle", "bottle"]
    engine.dispose()
    print(
        "PASS: two detections, GPS consent and access, bin token and calibration, offline guide and mocked Ollama contract"
    )
