# WasteWise AI

WasteWise AI is a local-first smart waste management campus system. It combines a role-based web application, waste image recognition, collection routing, bin monitoring, service workflows, recycling marketplace, food tracking, multilingual guidance, live GPS, ESP32 sensor input, and an optional local AI assistant.

The default project is a simulated Pune campus pilot. It does not require cloud accounts, Firebase, API keys, a GPU, sensors, or a hosted database.

- Local application: `http://127.0.0.1:8000`
- API documentation: `http://127.0.0.1:8000/docs`
- Demo roles: Admin, Citizen, Collector, Recycler, and Super Admin

## Features

### Role-based campus management

- **Citizen:** submit complaints and pickup requests, view points, create marketplace offers, record food quantities, and request bin collection.
- **Collector:** view assigned jobs, confirm collection, enter weight, update GPS location, and manage the shared collection queue.
- **Recycler:** reserve market listings, accept collected handovers, and view recycling activities.
- **Admin:** manage service requests, advance the simulated campus, monitor bins, plan routes, resolve complaints, and export data.
- **Super Admin:** share Admin controls and manage access across the campus pilot.
- **Admin 2:** use a separate demo administrator account with the same Admin permissions.
- **Registered citizens:** Admin and Super Admin accounts can view citizen emails, account type, eco points, and open request counts.

Demo roles are available through one-click sign-in. Production mode disables demo accounts and uses configured email/password accounts.

### Waste image scanning

The Waste Scanner provides two analysis modes:

- **Single item:** classifies an uploaded image into cardboard, glass, metal, paper, plastic, or trash using a MobileNetV2 feature extractor and a trained logistic classifier.
- **Multiple objects:** uses YOLOv10n to locate and label selected object types, including bottles, cups, food, electronics, books, bags, and utensils.

The browser overlays numbered object boxes and uses a local ONNX model with CPU execution. Uploaded images are not retained after analysis. The application records scan results and optional user corrections.

### Bin monitoring and simulation

- Twenty simulated campus bins with fill, capacity, and sensor metadata.
- Manual fill updates for administrators.
- Simulated hour advancement and fill growth.
- Linear fill-rate forecasting.
- Sensor health alerts for readings older than two minutes.
- Automatic collection reset for resolved complaint collections.
- CSV export of current bin readings.

The campus model is deterministic and intended for demonstrations and testing, not real-world capacity planning.

### Collection routing

The route planner accepts:

- Vehicle capacity in kilograms.
- Fullness threshold.
- Maximum trip count or route limit.

It prioritizes bins, performs priority packing, and searches for exact trip order within the available planning algorithm. A selected trip shows its ordered stops and predicted load.

### Service desk and handover workflow

Complaints and pickup requests move through a shared job workflow:

1. Citizen submits a Complaint or Pickup.
2. Admin assigns the request.
3. Collector records weight and marks it collected.
4. Admin resolves a complaint.
5. Recycler accepts a pickup.
6. Citizen receives 30 reward points for completion.

Reopening or changing a completed workflow removes or restores credits according to the application state rules.

### Marketplace

- Citizens publish waste listings with material and quantity.
- Recycler accounts reserve listings.
- Listing state is visible to authorized role dashboards.
- Marketplace and collection workflows remain separate from physical transactions.

### Food records

Food records compare prepared and consumed quantities using a rolling mean. The dashboard reports waste totals and trends to support campus awareness activities.

### Sorting guide

The built-in sorting guide categorizes waste streams and contains English, Marathi, and Hindi entries. EcoBot can answer local sorting questions in the selected language.

### EcoBot AI assistant

EcoBot can use a locally installed Ollama service. It sends only the user's current question and a language-specific context prompt; conversation history is not sent.

- Default service: `http://127.0.0.1:11434`
- Default model: `qwen2.5:1.5b`
- Offline fallback: local keyword lookup
- Ollama mode: generated reply labeled with the active model

Configure `OLLAMA_URL` and `OLLAMA_MODEL` through the server environment. No API key or cloud AI account is required.

### Multilingual interface

The interface supports English, Marathi (`मराठी`), and Hindi (`हिन्दी`). Language selection persists across authentication and dashboard navigation.

Translations cover labels, workflows, and forms. User-entered text, identifiers, API fields, technical units, and raw errors remain in their original form.

### Live GPS

Collectors can explicitly start browser location sharing and stop it at any time.

- Location is updated only after browser permission is granted.
- Admin and authorized dashboards receive the latest collector position.
- Readings refresh approximately every five seconds.
- Coordinates expire after 90 seconds.
- Admin users can open the latest position in OpenStreetMap.

Live GPS is independent of the simulated collection map. Use test coordinates only in the demo.

### ESP32 sensor integration

The repository includes an ESP32 and ultrasonic sensor sketch:

- Classic ESP32 DevKit support.
- Trigger GPIO25 and echo GPIO26.
- Five ultrasonic samples every 30 seconds.
- Minimum of three reliable readings.
- HTTPS sensor reporting with bearer authentication.
- Configurable empty and full distances.
- Automatic or manual calibration into percentage fill.

See [HARDWARE.md](./HARDWARE.md) for wiring and provisioning.

## Technology stack

| Area | Technologies |
|---|---|
| Backend | Python 3.12, FastAPI, Uvicorn, Pydantic |
| Frontend | Next.js 16, React 19, TypeScript 5.9 |
| Database | SQLite for local demo; PostgreSQL 16 for production |
| ORM | SQLAlchemy 2.1 |
| Authentication | Argon2 password hashing, JWT, signed HTTP cookies |
| Image AI | ONNX Runtime, ONNX, NumPy, Pillow |
| Single-image model | MobileNetV2 encoder and scikit-learn logistic classifier |
| Object detection | YOLOv10n ONNX model |
| Local AI | Ollama, Qwen 2.5 |
| Hardware | ESP32, Arduino, PlatformIO, ultrasonic sensor |
| Deployment | Docker, Docker Compose, Caddy HTTPS proxy |
| Testing | FastAPI TestClient, pytest-style assertions, mock HTTP |
| Geolocation | Browser Geolocation API and OpenStreetMap links |

Python runtime dependencies are listed in [requirements.txt](./requirements.txt). Frontend dependencies are listed in [frontend/package.json](./frontend/package.json).

## Architecture

```text
Browser / Next.js static UI
            |
            | HTTPS or localhost HTTP
            v
FastAPI REST API
            |
  +---------+----------+-----------+
  |                    |           |
SQLAlchemy          ONNX Runtime  Ollama
  |                    |           |
SQLite/PostgreSQL  Vision models  Local LLM
```

Key source files:

- `main.py` - API routes, authentication, middleware, persistence, and role authorization.
- `operations.py` - campus simulation, forecasting, packing, and route planning.
- `vision.py` - ONNX image encoding and YOLO multiple-object detection.
- `integrations.py` - EcoBot and external Ollama integration.
- `configure.py` - production users and ESP32 bin provisioning.
- `frontend/app/page.tsx` - main dashboard and role workflows.
- `frontend/app/advanced.tsx` - EcoBot and live GPS components.
- `frontend/app/languages.ts` - interface translations.
- `test_system.py` - core system workflow tests.
- `test_advanced.py` - GPS, sensor, AI fallback, and multiple-object tests.
- `firmware/WasteBin/WasteBin.ino` - ESP32 sensor publisher.

## Windows quick start

Requirements:

- 64-bit Python 3.12
- Microsoft Visual C++ 2015-2022 x64 runtime
- Internet access for the first dependency installation

Double-click [Start-WasteWise.cmd](./Start-WasteWise.cmd). The script creates `.venv`, installs `requirements.txt`, creates the SQLite database, and starts the server.

Then open:

- Application: `http://127.0.0.1:8000`
- API docs: `http://127.0.0.1:8000/docs`

To stop the server, press `Ctrl+C` in its terminal.

### Manual Windows startup

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

If port 8000 is occupied, change the final command to port 8001 and open `http://127.0.0.1:8001`.

The first launch creates:

- `data/campus.db` - SQLite database.
- `data/session.key` - private JWT signing key.

Keep these private and back them up with care.

## Local testing

Run all core tests from the project root:

```powershell
.\.venv\Scripts\python.exe test_system.py
.\.venv\Scripts\python.exe test_advanced.py
```

Core tests cover authentication, role authorization, service jobs, rewards, routing, image inference, marketplace reservations, and food records.

Advanced tests cover:

- Two-bottle object detection.
- Live GPS consent and access.
- Sensor bearer tokens and calibrated fill values.
- Offline EcoBot fallback.
- Mocked Ollama message generation.

No physical board, real coordinates, or Ollama service is required for the test scripts.

## Demo walkthrough

1. Open the application and choose **Admin** under the demo roles.
2. Open **Waste scanner** and scan `examples/pair.jpg` in Multiple objects mode.
3. Sign out and choose **Citizen**.
4. Open **Service desk** and submit a Complaint for Canteen bin B102.
5. Submit a Pickup with a material and preferred date.
6. Sign in as **Admin**, assign both requests, and manage the shared queue.
7. Sign in as **Collector**, record weights, and confirm collection.
8. Sign in as **Admin** to resolve the complaint.
9. Sign in as **Recycler** to accept a collected pickup.
10. Return to the **Citizen** view and confirm reward points.

Additional demonstrations:

- Set manual bin readings and advance simulated time.
- Enter route capacity and threshold, then optimize a collection route.
- Publish and reserve marketplace listings.
- Record prepared and consumed food quantities.
- Switch among English, Marathi, and Hindi.

## Image model details

The bundled `encoder.onnx` is based on MobileNetV2 feature extraction. It produces 1,280 features per image. A logistic classifier trained on the TrashNet dataset selects among six material classes.

The recorded test experiment used:

- 1,766 training images.
- 379 validation images.
- 379 test images.
- Stratified split with seed 42.
- Identical-file deduplication by SHA-256.
- Validation-selected regularization: `C=0.1`.
- Test accuracy: 85.22%.
- Test macro F1: 0.819.

See [metrics.json](./metrics.json) and [Validation.ipynb](./Validation.ipynb) for metrics and experiments.

### Retraining

The following commands provide an optional retraining workflow:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-train.txt
.\.venv\Scripts\python.exe train.py dataset-resized
```

The training dataset is not bundled in full. Training overwrites `head.npz` and `metrics.json`; use a separate copy of the project.

Model scores are uncalibrated. High confidence does not prove that an item is recyclable or safe. Do not use the scanner for medical, sharp, hazardous, battery, sanitary, or other safety-critical waste decisions.

## Docker deployment

Local Docker Compose uses SQLite configuration:

```powershell
docker compose up --build
```

Stop the stack:

```powershell
docker compose down
```

Production Compose supports PostgreSQL, Caddy HTTPS, a read-only application container, an optional Ollama profile, persistent database storage, and persistent configuration.

```powershell
Copy-Item .env.production.example .env.production
docker compose --env-file .env.production -f compose.production.yaml up -d --build
```

Complete setup instructions are in [DEPLOYMENT.md](./DEPLOYMENT.md).

Production mode:

- Disables demo accounts.
- Requires `DEMO=0`.
- Uses a dedicated database.
- Uses HTTPS.
- Allows configured citizen registration.
- Requires separate account provisioning.

## API overview

Main endpoint groups:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/{mode}` | Register or authenticate |
| POST | `/api/v1/logout` | End the current session |
| GET | `/api/v1/health` | Deployment health |
| GET | `/api/v1/state` | Current role and campus state |
| POST | `/api/v1/actions/{op}` | Execute role-authorized actions |
| GET | `/api/v1/routes` | Generate collection routes |
| POST | `/api/v1/scan` | Analyze one waste item |
| POST | `/api/v1/detect` | Detect multiple objects |
| POST | `/api/v1/chat` | Ask EcoBot |
| POST | `/api/v1/gps` | Publish collector GPS |
| GET | `/api/v1/gps` | Read authorized GPS positions |
| POST | `/api/v1/gps/stop` | Stop collector publishing |
| POST | `/api/v1/sensor` | Submit authenticated bin sensor data |

Write requests require `X-WasteWise: 1` and a same-origin session cookie. Open `/docs` for request and response schemas.

## ESP32 sensor setup

Provision a bin in the application environment:

```powershell
.\.venv\Scripts\python.exe configure.py bin 101 90 10
```

The command prints a private bearer token and creates `data/B101.json`. Copy [firmware/WasteBin/example.h](./firmware/WasteBin/example.h) to `secrets.h`, add the token and Wi-Fi details, and build with Arduino IDE or PlatformIO.

Example sensor request:

```http
POST /api/v1/sensor
X-WasteWise: 1
Authorization: Bearer <token>
Content-Type: application/json

{"bin":101,"cm":30}
```

Sensor input and GPS both require test or controlled deployment credentials. Never commit private tokens or real location data.

## Project structure

```text
WasteWise/
├── main.py                 FastAPI application
├── operations.py           Campus simulation and routing
├── vision.py               ONNX image analysis
├── integrations.py         Ollama and EcoBot integration
├── configure.py            User and sensor configuration
├── test_system.py          Core workflow tests
├── test_advanced.py        GPS, sensor, and AI tests
├── train.py                Optional classifier retraining
├── encoder.onnx            MobileNetV2 feature encoder
├── yolo.onnx               YOLOv10n object detector
├── head.npz                Trained waste classifier weights
├── frontend/
│   ├── app/                Next.js pages and components
│   ├── out/                Static export served by FastAPI
│   └── package.json        Frontend dependencies
├── firmware/WasteBin/      ESP32 sensor example
├── examples/               Scanner test images
├── compose.yaml            Local Docker Compose
├── compose.production.yaml Production Docker Compose
├── DEPLOYMENT.md           Production deployment guide
├── HARDWARE.md             ESP32 hardware guide
└── PROJECT_STATUS.md       Evidence and pilot limitations
```

## Security and privacy

- Default demo credentials are non-production shared role accounts.
- Keep the default demo on loopback or a controlled network.
- Passwords use Argon2.
- JWT sessions expire after eight hours.
- A new sign-in invalidates a previous session for the same account.
- Production demo buttons are disabled.
- Sensor devices use one-time provisioned bearer tokens.
- Live GPS is opt-in and expires quickly.
- Uploaded images are processed locally and not retained.
- EcoBot does not send previous conversation turns to Ollama.

Do not submit personal information, real GPS coordinates, confidential credentials, or physical safety-critical decisions through the demo.

## Pilot limitations

- One shared campus state and single campus record.
- Shared demo roles are not suitable for real access control.
- The campus map and collection distances are illustrative.
- Forecasting uses simulated hourly increments.
- Sensor fill is derived from one distance measurement.
- GPS uses in-process storage and requires one application process.
- Live GPS is foreground browser tracking, not continuous vehicle telemetry.
- Object and material detections are assistive and may be inaccurate.
- EcoBot replies can be incorrect or mistranslated.
- Production rollout requires account recovery, rate limiting, monitoring, backups, privacy review, and accuracy testing.

See [PROJECT_STATUS.md](./PROJECT_STATUS.md) for validation evidence and known limits.

## Data and model downloads

The application exposes:

- `/source.zip` - allow-listed application source archive.
- `/weights.zip` - packaged model weights.

Rebuild these archives after source or model changes with:

```powershell
.\.venv\Scripts\python.exe package_source.py
```

Do not include `.env`, private databases, signing keys, sensor secrets, or personal data in public archives.

## Acknowledgements

- TrashNet by Gary Thung and Mindy Yang.
- MobileNetV2 model and ONNX model ecosystem.
- YOLOv10n upstream project and ONNX Community package.
- Open-source libraries listed in `requirements.txt` and `frontend/package-lock.json`.

Review the bundled model and software licenses before redistribution or wider deployment.
