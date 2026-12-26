"""Run locally on the host or via docker compose exec. Never share provisioned keys."""

import sys, secrets, json, getpass
from pathlib import Path

if sys.argv[1] == "bin":
    n = int(sys.argv[2])
    empty = float(sys.argv[3])
    full = float(sys.argv[4])
    if not (101 <= n <= 120 and 2 <= full < empty <= 495):
        raise SystemExit("Check B101–B120 and empty/full distances in cm")
    path = Path(f"data/B{n}.json")
    path.parent.mkdir(exist_ok=True)
    token = secrets.token_hex(32)
    with path.open("x") as f:
        json.dump(dict(token=token, empty=empty, full=full), f)
    path.chmod(0o600)
    print("Private device token:", token)
elif sys.argv[1] == "user":
    from main import User, Session, engine, roles, ph

    role, email = sys.argv[2], sys.argv[3].lower().strip()
    if role not in roles or "@" not in email or email.endswith("@demo.local"):
        raise SystemExit("Invalid role or email")
    pw = getpass.getpass("Password (14+ characters): ")
    if len(pw) < 14 or pw != getpass.getpass("Confirm: "):
        raise SystemExit("Retry")
    with Session(engine) as db:
        if db.get(User, email):
            raise SystemExit("Existing account")
        db.add(User(email=email, password=ph.hash(pw), role=role))
        db.commit()
