# Advanced campus edition

Working local pilot with role dashboards, SQLite or PostgreSQL, a trained six-way material classifier, YOLOv10n multiple-object recognition, sensor ingestion, opt-in GPS, English, Hindi and Marathi screens, collection routing, handover workflow, alerts in the bin list, a marketplace, meal records, CSV export and EcoBot.

## Evidence

- The included pair of bottles produced two detections in ONNX Runtime and Chromium. No campus detection accuracy is claimed.
- The Next.js static export built successfully. The admin views were exercised in Hindi and Marathi at 390 px. A Chromium test passed with emulated geolocation and stop sharing.
- The API tests exercise role authorization, calibrated sensor payloads and resistance to simulated clock changes, plus GPS access and deletion.
- EcoBot fallback was checked in a browser. Ollama was also tested with a local Qwen2.5 0.5B Instruct model. A raw import without the correct chat template went off topic. With the Qwen chat template the food sorting question received the expected wet stream answer. This is a connectivity and smoke test only. The recommended 1.5B model and multilingual reply quality were not evaluated.
- Firmware built successfully with PlatformIO espressif32 6.10.0 for esp32dev using template settings. No physical board or phone was connected. Docker Compose configuration and the Caddyfile validated. A production-mode test blocked demo accounts, enforced login, and allowed citizen sign-up. Windows and private Docker deployment were not exercised. Deployment configuration only. See DEPLOYMENT.md.

## Pilot limits

The default demo has one-click privileged roles and must stay on loopback. Shared state uses one versioned database record per campus in this prototype. Live GPS requires one API process. The campus map and simulated distances are illustrative. The forecast is trained on synthetic hourly increments. Sensor fill is inferred from a single measured distance. Meals use a rolling mean. Admin and Super Admin share permissions. No payment or physical actuator workflows.
