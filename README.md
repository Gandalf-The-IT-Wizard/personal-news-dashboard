# Personal News Dashboard

A small private-use web dashboard that gathers current RSS/Atom stories for:

- Servers / Virtualization / Network
- Gaming
- Interesting Topics — a wider net covering AI, automation, developer tools, security, science, open source, and peculiar internet machinery.

The app has no login by design. It is intended to be exposed through Traefik as a public read-only dashboard.

## Daily refresh

The dashboard can serve a generated daily snapshot from `data/news.json`. Generate it with:

```bash
npm run update-news
```

A Hermes scheduled job refreshes this file on `gandalf-apps.lab` before 07:00 CEST each morning.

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
