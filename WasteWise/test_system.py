"""Run with python test_system.py. Uses an isolated database."""

import os, tempfile, io
from fastapi.testclient import TestClient
from PIL import Image

tmp = tempfile.TemporaryDirectory()
os.environ.update(DATABASE_URL="sqlite:///" + tmp.name + "/test.db", DEMO="1")
from main import app, engine


def client(role=None):
    x = TestClient(app, headers={"X-WasteWise": "1"})
    if role:
        assert x.post("/api/v1/auth/demo", json={"role": role}).status_code == 200
    return x


def act(x, action, status=200, **data):
    r = x.post("/api/v1/actions/" + action, json=data)
    assert r.status_code == status, r.text


def state(x):
    return x.get("/api/v1/state").json()


a, c, w, r = map(client, ["Admin", "Citizen", "Collector", "Recycler"])
assert client().get("/api/v1/state").status_code == 401
act(c, "advance", 403, id=1)
act(a, "advance", id=3)
assert state(a)["hour"] == 15
for i, kind in enumerate(["Complaint", "Pickup"], 1):
    act(c, kind, text="glass", id=2)
    act(w, "Collected", 403, id=i)
    act(a, "Assigned", id=i)
    act(w, "Collected", id=i, value=3)
    act(w, "Collected", 403, id=i)
    act(a if i == 1 else r, "Resolved" if i == 1 else "Accepted", id=i)
assert state(c)["points"] == 30 and state(c)["bins"][2]["fill"] == 0
act(c, "offer", text="paper", value=10)
act(r, "reserve", id=1)
act(a, "food", value=50, amount=30)
paths = a.get("/api/v1/routes?limit=1&capacity=300").json()
assert all(j["load"] <= 300 and j["after"] <= j["before"] for j in paths)
assert sorted(i for j in paths for i in j["ids"]) == [i for i in range(20) if i != 2]
photo = io.BytesIO()
Image.new("RGB", (200, 200), "white").save(photo, "PNG")
x = c.post("/api/v1/scan", files={"image": photo.getvalue()})
assert x.status_code == 200 and 0 <= x.json()["score"] <= 1, x.text
act(c, "feedback", id=1, text="unknown")
assert state(c)["scans"][0]["feedback"] == "unknown"
new = client()
credentials = dict(email="student@example.org", password="a-test-password")
for op in ["auth/register", "logout", "auth/login"]:
    assert new.post("/api/v1/" + op, json=credentials).status_code == 200
assert state(new)["role"] == "Citizen" and not state(new)["jobs"]
registered = state(a)["citizens"]
assert any(x["email"] == "student@example.org" and x["account"] == "Registered" for x in registered)
a2 = client("Admin 2")
assert state(a2)["role"] == "Admin 2"
assert "citizens" in state(a2)
engine.dispose()
tmp.cleanup()
print(
    "PASS: authentication, roles, assignment, handover, rewards, bins, routing, image inference, feedback, reservations, meals"
)
