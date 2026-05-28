# Personal News Dashboard

A small private-use web dashboard that gathers current RSS/Atom stories for:

- Servers / Virtualization / Network
- Gaming
- AI / Automation — chosen because Soveticka's homelab and hobbies orbit complex systems and automation.

The app has no login by design. It is intended to be exposed through Traefik as a public read-only dashboard.

## Local development

```bash
npm test
npm start
```

Open `http://localhost:8123`.

## Deployment

```bash
docker compose up -d --build
curl http://192.168.10.113:8123/health
```

The production compose file binds to `192.168.10.113:8123`, matching `gandalf-apps.lab`. Use that address for host-side checks; `127.0.0.1` is not bound by design.
