# Prepare a single-campus deployment

These files are templates for a controlled pilot. Nothing is published. The default Start-WasteWise.cmd and compose.yaml enable one-click demo roles. Keep them on loopback. Do not submit personal information or real GPS data through a shared demo.

## Linux server with Docker Compose v2 and a DNS name

Deploy a fresh extraction to an isolated host. Use a separate database and volumes from the demo. Do not copy a local data directory or any firmware secrets. The deployment file exposes Caddy on ports 80 and 443. The API, PostgreSQL and optional Ollama service have no published ports. Point the hostname to your host and arrange access controls for your pilot.

1. Copy .env.production.example to .env.production, restrict it to your account, and replace DOMAIN with your hostname. Generate a random hex string using the following command and use the output as DB_PASSWORD. Do not paste credentials into chat or commit them.
   
       python3 -c "import secrets; print(secrets.token_hex(32))"

2. Run these commands from the extracted project directory in Bash. The first command defines a helper for this shell.

       campus_compose() { docker compose --env-file .env.production -f compose.production.yaml "$@"; }
       campus_compose config --quiet
       campus_compose up -d --build
       campus_compose ps
       campus_compose exec app python configure.py user Admin admin@example.org
       campus_compose exec app python configure.py user Collector collector@example.org
       campus_compose exec app python configure.py user Recycler recycler@example.org

   Replace the examples with your organization addresses. Each command prompts for a new password. Avoid using a public computer for setup. The administrator command only creates new accounts. Citizen registration remains open to those who can reach the service.

3. Optional local model in Docker. This downloads model weights and requires additional memory.

       campus_compose --profile ai up -d
       campus_compose exec ollama ollama pull qwen2.5:1.5b

4. Open the HTTPS site. Verify /api/v1/health returns demo false, demo buttons are absent, and an unauthenticated /api/v1/state returns 401. Verify login, logout, translation, scanning and GPS stop with test data. Caddy needs working DNS and certificate issuance. HTTP access to the app container is internal. Only the HTTPS proxy should face users.
5. To provision a sensor, follow HARDWARE.md. The configuration volume holds authentication and device secrets. Use one application process because location sharing uses short-lived memory.
6. Save a database backup before upgrades. Protect and back up the config volume separately. Verify restoration on a separate test instance before switching. Stop services without deleting volumes.

       campus_compose exec -T db pg_dump -U campus -d wastewise -Fc > wastewise.dump
       campus_compose --profile ai down

## Release limits

The example uses a shared campus record and a single-process API. There is no organization separation. A real rollout still needs a review of authentication abuse controls, account recovery, privacy and consent, monitoring, model accuracy on local items and capacity testing. Restrict access to approved pilot participants and configure request throttling upstream. Review and pin image digests and review the bundled model licenses before distribution. Update source.zip after source changes using package_source.py. It must contain only public project materials. Never include .env, data, secrets.h, internal addresses or credentials.
