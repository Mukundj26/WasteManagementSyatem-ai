from copy import deepcopy
import secrets, os, time, io, json
from pathlib import Path
from fastapi import FastAPI, Request, Response, HTTPException, UploadFile, Depends
from fastapi.staticfiles import StaticFiles
from sqlalchemy import create_engine, String, JSON, Integer
from sqlalchemy.orm import Session, DeclarativeBase, mapped_column
from sqlalchemy.orm.exc import StaleDataError
from sqlalchemy.exc import IntegrityError
from argon2 import PasswordHasher
from pydantic import BaseModel, Field
import jwt
from operations import initial, advance, forecast, routes, mae
from vision import classify

app = FastAPI(title="WasteWise campus API")
Path("data").mkdir(exist_ok=True)
engine = create_engine(os.getenv("DATABASE_URL", "sqlite:///data/campus.db"))


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"
    email = mapped_column(String, primary_key=True)
    password = mapped_column(String)
    role = mapped_column(String)
    session = mapped_column(String, default="")


class Campus(Base):
    __tablename__ = "campus"
    id = mapped_column(String, primary_key=True)
    state = mapped_column(JSON)
    version = mapped_column(Integer, nullable=False)
    __mapper_args__ = {"version_id_col": version}


ph = PasswordHasher()
Base.metadata.create_all(engine)
key = Path("data/session.key")
if not key.exists():
    key.write_text(secrets.token_hex(48))
secret = key.read_text()
demo = os.getenv("DEMO", "1") == "1"
roles = ["Admin", "Admin 2", "Citizen", "Collector", "Recycler", "Super Admin"]
with Session(engine) as db:
    if not db.get(Campus, "pune"):
        db.add(Campus(id="pune", state=initial()))
    if demo:
        for role in roles:
            email = role.lower().replace(" ", "") + "@demo.local"
            if not db.get(User, email):
                db.add(User(email=email, role=role, password="disabled"))
    db.commit()


def check(ok, detail="Permission denied", code=403):
    if not ok:
        raise HTTPException(code, detail)


def session():
    with Session(engine) as db:
        yield db


@app.middleware("http")
async def guard(request: Request, call_next):
    if (
        request.method not in ["GET", "HEAD"]
        and request.headers.get("X-WasteWise") != "1"
    ):
        return Response(status_code=403)
    return await call_next(request)


class Auth(BaseModel):
    email: str = Field(default="", max_length=160)
    password: str = Field(default="", max_length=128)
    role: str = ""


@app.post("/api/v1/auth/{mode}")
def auth(mode: str, a: Auth, response: Response, db: Session = Depends(session)):
    email = a.email.lower().strip()
    if mode == "demo":
        check(demo and a.role in roles)
        email = a.role.lower().replace(" ", "") + "@demo.local"
    u = db.get(User, email)
    if mode == "register":
        check(
            "@" in email
            and not email.endswith("@demo.local")
            and len(a.password) >= 10,
            "Enter email and 10+ character password",
            400,
        )
        check(not u, "Email already registered", 409)
        u = User(email=email, role="Citizen", password=ph.hash(a.password))
        db.add(u)
    elif mode == "login":
        try:
            ph.verify(u.password, a.password)
        except Exception:
            raise HTTPException(401, "Invalid credentials")
    else:
        check(mode == "demo" and u is not None)
    u.session = secrets.token_urlsafe()
    token = jwt.encode(
        {"sub": email, "jti": u.session, "exp": int(time.time()) + 28800},
        secret,
        algorithm="HS256",
    )
    try:
        db.commit()
    except IntegrityError:
        raise HTTPException(409, "Email taken")
    response.set_cookie(
        "ww",
        token,
        httponly=True,
        samesite="strict",
        secure=os.getenv("HTTPS") == "1",
        max_age=28800,
    )
    return {"role": u.role}


def user(request: Request, db: Session = Depends(session)):
    try:
        claims = jwt.decode(request.cookies.get("ww", ""), secret, algorithms=["HS256"])
    except jwt.PyJWTError:
        raise HTTPException(401, "Sign in")
    u = db.get(User, claims["sub"])
    check(
        u
        and u.session == claims["jti"]
        and (demo or not u.email.endswith("@demo.local")),
        "Sign in",
        401,
    )
    return u


@app.post("/api/v1/logout")
def logout(response: Response, u=Depends(user), db: Session = Depends(session)):
    forget(u.email)
    u.session = ""
    db.commit()
    response.delete_cookie("ww")
    return {}


def admin(u):
    return u.role in ["Admin", "Admin 2", "Super Admin"]


@app.get("/api/v1/health")
def health():
    return dict(demo=demo)


@app.get("/api/v1/state")
def state(u=Depends(user), db: Session = Depends(session)):
    s = db.get(Campus, "pune").state
    citizens = []
    if admin(u):
        citizen_users = (
            db.query(User)
            .filter(User.role == "Citizen")
            .order_by(User.email.asc())
            .all()
        )
        citizens = [
            dict(
                email=citizen.email,
                account="Demo" if citizen.email.endswith("@demo.local") else "Registered",
                points=sum(
                    20 if job["status"] == "Accepted"
                    else 10 if job["status"] == "Resolved"
                    else 0
                    for job in s["jobs"]
                    if job["owner"] == citizen.email
                ),
                open_requests=sum(
                    1
                    for job in s["jobs"]
                    if job["owner"] == citizen.email
                    and job["status"] not in ["Resolved", "Accepted"]
                ),
            )
            for citizen in citizen_users
        ]
    jobs = [
        j
        for j in s["jobs"]
        if admin(u)
        or j["owner"] == u.email
        or (u.role == "Collector" and j["status"] in ["Assigned", "Collected"])
        or (
            u.role == "Recycler"
            and j["status"] in ["Collected", "Accepted"]
            and j["kind"] == "Pickup"
        )
    ]
    return dict(
        **{k: s[k] for k in ["history", "hour", "offers"]},
        bins=[forecast(b, s["hour"]) for b in s["bins"]],
        user=u.email,
        role=u.role,
        jobs=jobs,
        food=s["food"] if admin(u) else [],
        log=s["log"][:60] if admin(u) else [],
        citizens=citizens,
        scans=[v for v in s["scans"] if v["owner"] == u.email][:25],
        mae=mae,
        metrics=json.loads(Path("metrics.json").read_text()),
        points=sum(
            20 if j["status"] == "Accepted" else 10 if j["status"] == "Resolved" else 0
            for j in jobs
            if j["owner"] == u.email
        )
    )


class Action(BaseModel):
    id: int = Field(default=0, ge=0)
    text: str = Field(default="", max_length=350)
    value: float = Field(default=0, ge=0, le=100000)
    amount: float = Field(default=0, ge=0, le=100000)


def save(db, c, s, u, action):
    s["log"].insert(0, dict(action=action, user=u.email, hour=s["hour"]))
    c.state = s
    try:
        db.commit()
    except StaleDataError:
        raise HTTPException(409, "Another update occurred. Refresh and retry.")


def read(db):
    c = db.get(Campus, "pune")
    return c, deepcopy(c.state)


@app.post("/api/v1/actions/{op}")
def action(op: str, a: Action, u=Depends(user), db: Session = Depends(session)):
    c, s = read(db)
    t = a.text.strip()
    if op == "advance":
        check(admin(u) and a.id in (1, 3, 6, 24))
        advance(s, a.id)
    elif op == "reading":
        check(admin(u) and a.id < 20 and a.value <= 100)
        s["bins"][a.id] = dict(s["bins"][a.id], fill=a.value, source="Manual")
    elif op in ["Complaint", "Pickup"]:
        check(t and a.id < 20, "Choose a location and enter details", 400)
        s["jobs"].insert(
            0,
            dict(
                id=len(s["jobs"]) + 1,
                kind=op,
                status="Submitted",
                owner=u.email,
                bin=a.id,
                text=t,
                hour=s["hour"],
                kg=0,
            ),
        )
    elif op in ["Assigned", "Collected", "Resolved", "Accepted", "Reopened"]:
        j = next((j for j in s["jobs"] if j["id"] == a.id), None)
        check(j, "Unknown job", 404)
        old = j["status"]
        if op == "Assigned":
            check(admin(u) and old in ["Submitted", "Reopened"])
        if op == "Collected":
            check(u.role == "Collector" and old == "Assigned")
            if j["kind"] == "Complaint" and s["bins"][j["bin"]]["source"] != "ESP32":
                s["bins"][j["bin"]] = dict(
                    s["bins"][j["bin"]], fill=0, source="Collection"
                )
            j["kg"] = a.value
        if op == "Resolved":
            check(admin(u) and old == "Collected" and j["kind"] == "Complaint")
        if op == "Accepted":
            check(u.role == "Recycler" and old == "Collected" and j["kind"] == "Pickup")
        if op == "Reopened":
            check(u.email == j["owner"] and old == "Resolved")
        j["status"] = op
    elif op == "food":
        check(
            admin(u) and a.value >= a.amount,
            "Consumption cannot exceed preparation",
            400,
        )
        s["food"].insert(0, dict(prepared=a.value, used=a.amount, hour=s["hour"]))
    elif op == "offer":
        check(t and a.value > 0, "Enter material and requested price", 400)
        s["offers"].insert(
            0,
            dict(
                id=len(s["offers"]) + 1, material=t, price=a.value, status="Available"
            ),
        )
    elif op == "reserve":
        o = next((o for o in s["offers"] if o["id"] == a.id), None)
        check(u.role == "Recycler" and o and o["status"] == "Available")
        o["status"] = "Reserved"
    elif op == "feedback":
        v = next(
            (v for v in s["scans"] if v["id"] == a.id and v["owner"] == u.email), None
        )
        check(v and t)
        v["feedback"] = t
    else:
        raise HTTPException(404)
    save(db, c, s, u, op + " #" + str(a.id))
    return {}


@app.get("/api/v1/routes")
def plan(
    capacity: int = 250,
    limit: int = 75,
    u=Depends(user),
    db: Session = Depends(session),
):
    check(100 <= capacity <= 1000 and 1 <= limit <= 100)
    return routes(db.get(Campus, "pune").state["bins"], capacity, limit)


@app.post("/api/v1/scan")
def scan(image: UploadFile, u=Depends(user), db: Session = Depends(session)):
    data = image.file.read(6000001)
    check(len(data) <= 6000000, "Maximum 6 MB", 413)
    try:
        r = classify(io.BytesIO(data))
    except Exception:
        raise HTTPException(422, "Use a readable image under 18 megapixels")
    c, s = read(db)
    r.update(id=len(s["scans"]) + 1, owner=u.email)
    s["scans"].insert(0, r)
    save(db, c, s, u, "Scan")
    return r


from integrations import Question, answer
from vision import detect
from threading import Lock, Timer
from fastapi.responses import FileResponse


@app.post("/api/v1/chat")
def chat(q: Question, u=Depends(user)):
    return answer(q)


@app.post("/api/v1/detect")
def multiple(image: UploadFile, u=Depends(user)):
    data = image.file.read(6000001)
    check(len(data) <= 6000000, "Maximum 6 MB", 413)
    try:
        return dict(items=detect(io.BytesIO(data)))
    except (OSError, ValueError):
        raise HTTPException(422, "Use a readable image under 18 megapixels")


class Position(BaseModel):
    lat: float = Field(ge=-90, le=90)
    lon: float = Field(ge=-180, le=180)
    accuracy: float = Field(ge=0, le=100000)


locations = {}
lock = Lock()


def forget(name, stamp=None):
    with lock:
        if stamp is None or locations.get(name, {}).get("at") == stamp:
            locations.pop(name, None)


@app.post("/api/v1/gps")
def update(pos: Position, u=Depends(user)):
    check(u.role == "Collector")
    now = time.time()
    with lock:
        locations[u.email] = dict(**pos.model_dump(), at=now)
    timer = Timer(90, forget, args=(u.email, now))
    timer.daemon = True
    timer.start()
    return {"at": now}


@app.post("/api/v1/gps/stop")
def stop(u=Depends(user)):
    forget(u.email)
    return {}


@app.get("/api/v1/gps")
def live(u=Depends(user)):
    check(admin(u) or u.role == "Collector")
    with lock:
        return [
            dict(**value, collector=name)
            for name, value in locations.items()
            if (admin(u) or name == u.email) and time.time() - value["at"] < 90
        ]


class Reading(BaseModel):
    bin: int = Field(ge=101, le=120)
    cm: float = Field(gt=1, le=500)


@app.post("/api/v1/sensor")
def sensor(r: Reading, request: Request, db: Session = Depends(session)):
    path = Path("data") / ("B" + str(r.bin) + ".json")
    check(path.exists())
    cfg = json.loads(path.read_text())
    check(
        secrets.compare_digest(
            request.headers.get("authorization", "").encode(),
            ("Bearer " + cfg["token"]).encode(),
        )
    )
    check(cfg["full"] - 2 <= r.cm <= cfg["empty"] + 5, "Out of calibration range", 422)
    c, s = read(db)
    b = s["bins"][r.bin - 101]
    b.update(
        source="ESP32",
        cm=r.cm,
        received=int(time.time()),
        fill=round(
            max(
                0, min(100, 100 * (cfg["empty"] - r.cm) / (cfg["empty"] - cfg["full"]))
            ),
            1,
        ),
    )
    c.state = s
    try:
        db.commit()
    except StaleDataError:
        raise HTTPException(409, "Retry")
    return {"fill": b["fill"]}


@app.get("/source.zip")
def source():
    check(Path("source.zip").exists(), "Source package unavailable", 404)
    return FileResponse("source.zip")


@app.get("/weights.zip")
def weights():
    return FileResponse("weights.zip")


app.mount("/", StaticFiles(directory="frontend/out", html=True, check_dir=False))
