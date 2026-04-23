<div align="center">

<!-- Organization Logo -->
<img src="public/uploads/watchdocs.png" width="240" alt="WatchDocs logo">

<!-- Typing Animation -->
<a href="https://git.io/typing-svg"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=26&duration=3000&pause=1000&color=B03A2E&center=true&vCenter=true&width=820&lines=👋+WatchDocs+%E2%80%94+Engineer+Workspace;Automation+%E2%80%A2+Preview+%E2%80%A2+Notes+%E2%80%A2+Diagram;Site+Survey+Tooling+for+Network+%26+CCTV" alt="WatchDocs banner"/></a>

<br>

<p>
  <img src="https://img.shields.io/badge/Version-1.0.0-B03A2E?style=for-the-badge&labelColor=1a1a1a" />
  <img src="https://img.shields.io/badge/Status-Production-4CAF50?style=for-the-badge&labelColor=1a1a1a" />
  <img src="https://img.shields.io/badge/Stack-Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Runtime-Node_20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Container-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
</p>

<p>
  <img src="https://img.shields.io/badge/Field-IT_Infrastructure_%26_Network-00B4D8?style=flat-square&labelColor=1a1a1a" />
  <img src="https://img.shields.io/badge/Location-Bangkok%2C_Thailand-FF6B6B?style=flat-square&labelColor=1a1a1a" />
  <a href="mailto:support@dynamicdev.asia"><img src="https://img.shields.io/badge/Support-support%40dynamicdev.asia-D14836?style=flat-square&logo=gmail&logoColor=white" /></a>
  <a href="https://github.com/dynamicdev-official"><img src="https://img.shields.io/badge/Org-dynamicdev--official-181717?style=flat-square&logo=github&logoColor=white" /></a>
</p>

</div>

---

## 📊 Overview

<table>
<tr>
<td width="55%">

###  👩‍🚀Vision
> *An engineer-first workspace that unifies automation, documentation, site-survey, and architecture diagramming in one lightweight container.*

**WatchDocs** is a single-surface productivity canvas built for the day-to-day work of network, CCTV, and IT-infrastructure engineers. Automate routine checks, sketch topologies, annotate floor plans, and ship living documentation without juggling five separate tools.

</td>
<td width="45%">

###  📽️Feature Pillars
- **Automation Playground** - Visual node editor with typed input / process / output nodes, variables, and simulated runs
- **Preview** - Split-pane Markdown and HTML live preview
- **Fast-Note** - Rich text notes tuned for field surveys
- **Playground Diagram** - Network and CCTV topology with floor-plan overlay, styled cables, and flow animations

</td>
</tr>
</table>

---

## 📸 Screenshots & Views

<div align="center">

| View | Screenshot | Purpose | Highlights |
|:---|:---|:---|:---|
| **Automation Playground**<br>(Dark & Light Mode) | <img src="public/uploads/Automation Playground Dark mode.png" width="350"><br><img src="public/uploads/Automation Playground White mode.png" width="350"> | Build repeatable workflows with input, process, and output nodes | Drag-and-drop canvas, per-type inspector, variables, simulated runs |
| **Preview**<br>(Markdown & HTML) | <img src="public/uploads/Markdown Preview mode.png" width="350"><br><img src="public/uploads/html Preview mode.png" width="350"> | Render live Markdown or HTML next to the source | Split-pane, font size control, export and share |
| **Fast-Note** | <img src="public/uploads/fastnote mode.png" width="350"> | Capture on-site notes in a mobile-friendly rich editor | Font family and size, alignment, save-to-device, share |
| **Playground Diagram** | <img src="public/uploads/Playground Diagram mode.png" width="350"> | Map network and CCTV devices over a real floor plan | SVG brand icons, styled connections, annotations, flow animations |

</div>

---

## 🫀  Tech Stack

<div align="center">

### Frontend & UI
<p>
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/shadcn%2Fui-0f172a?style=for-the-badge&logo=radix-ui&logoColor=white" />
  <img src="https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white" />
</p>

### Runtime & Delivery
<p>
  <img src="https://img.shields.io/badge/Node.js_20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Traefik-24A1C1?style=for-the-badge&logo=traefikproxy&logoColor=white" />
  <img src="https://img.shields.io/badge/Postgres-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
</p>

</div>

---

##  ℹ️Deployment Profile

<div align="center">

| Attribute              | Value                                                     |
|:-----------------------|:----------------------------------------------------------|
| **Public URL**         | `https://watchdocs.dynamicdev.asia`                       |
| **Port mapping**       | `3355:3355` (host : container)                            |
| **Container name**     | `watchdocs`                                               |
| **Image tag**          | `watchdocs:1.0.0`                                         |
| **Docker network**     | `dynamicdev-net` (shared, external)                       |
| **Restart policy**     | `unless-stopped`                                          |
| **Runs as**            | non-root user `nextjs` (UID 1001)                         |
| **Healthcheck**        | HTTP `GET /` on `127.0.0.1:3355` every 30s                |

</div>

---

##  🏖️Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/dynamicdev-official/watchdocs.git
cd watchdocs
```

### 2. Ensure the shared network exists

The compose stack expects `dynamicdev-net` to already be present on the Docker host. Create it once - every service in the ecosystem (Postgres, Traefik, Syscare, WatchDocs) attaches to the same network so containers can reach each other by name.

```bash
docker network create dynamicdev-net || true
```

### 3. Provide environment variables

```bash
cp .env.example .env
# edit DATABASE_URL, NEXT_PUBLIC_APP_URL, etc.
```

### 4. Build and start

```bash
docker compose up -d --build
```

### 5. Verify

```bash
docker compose ps
docker compose logs -f watchdocs
curl -I http://127.0.0.1:3355/
```

Open `https://watchdocs.dynamicdev.asia` once the reverse proxy has picked up the Traefik labels, or `http://<host>:3355` for direct access during bring-up.

---
🎋 Project Structure

```
watchdocs/
├── app/                      # Next.js App Router (pages, layouts, globals)
├── components/
│   ├── ui/                   # shadcn/ui primitives
│   └── watchdocs/            # Feature components (4 views)
│       ├── navbar.tsx
│       ├── status-bar.tsx
│       ├── automation-playground.tsx
│       ├── preview-view.tsx
│       ├── fast-note.tsx
│       ├── playground-diagram.tsx
│       └── diagram-icons.tsx
├── lib/                      # Shared utilities
├── public/                   # Static assets
├── Dockerfile                # Multi-stage production image
├── docker-compose.yml        # Stack definition (dynamicdev-net)
├── DEPLOYMENT.md             # Detailed self-host guide with Postgres
└── README.md                 # This file
```

---

##  👨‍💻Operational Commands

<div align="center">

| Action                       | Command                                                       |
|:-----------------------------|:--------------------------------------------------------------|
| Build image only             | `docker compose build`                                        |
| Start in background          | `docker compose up -d`                                        |
| Stop and remove              | `docker compose down`                                         |
| Rebuild from clean state     | `docker compose up -d --build --force-recreate`               |
| Follow logs                  | `docker compose logs -f watchdocs`                            |
| Inspect running container    | `docker exec -it watchdocs sh`                                |
| Check health                 | `docker inspect --format '{{.State.Health.Status}}' watchdocs` |
| Prune stale images           | `docker image prune -f`                                       |

</div>

---

##  📊 Architecture

```mermaid
graph LR
    A[Client Browser] -->|HTTPS| B[Traefik / Edge Proxy]
    B -->|watchdocs.dynamicdev.asia :443| C[WatchDocs Container :3355]
    C -->|Read / Write| D[(PostgreSQL)]
    C -->|Shared LAN| E[Other Services on dynamicdev-net]
    style B fill:#24A1C1,color:#fff
    style C fill:#B03A2E,color:#fff
    style D fill:#4169E1,color:#fff
```

All services share the external `dynamicdev-net` Docker network so that internal hostnames like `postgres`, `traefik`, and `watchdocs` resolve without exposing extra ports.

---

## 🛢️ Database

WatchDocs can run in **demo mode** (in-memory, no DB) for quick evaluation. For multi-user and persistent workspaces, pair it with a Postgres container on the same network. Full schema, migration SQL, and connection wiring are documented in [**DEPLOYMENT.md**](./DEPLOYMENT.md).

<div align="center">

| Table                  | Purpose                                           |
|:-----------------------|:--------------------------------------------------|
| `app_users`            | Account records (replace Supabase Auth)           |
| `notes`                | Fast-Note documents                               |
| `preview_docs`         | Preview view Markdown / HTML snippets             |
| `automations`          | Saved automation graphs                           |
| `automation_runs`      | Historical simulation / execution logs            |
| `diagrams`             | Playground Diagram devices, connections, regions  |

</div>

---

##  🔐 Security & Hardening

- Runs as **non-root** user inside the container (UID 1001)
- Reverse-proxy termination for TLS - do not expose `3355` to the public internet
- Bind-mount nothing into the container by default
- `.env` secrets stay on the host, never baked into the image
- Logging capped at 10 MB per file, 5 rotations, to avoid disk pressure
- Recommended companion services on the same network: Traefik (TLS), Watchtower (auto-update), Uptime Kuma (monitoring)

---

## 🚣 Roadmap

<div align="center">

| Milestone                              | Status              |
|:---------------------------------------|:-------------------:|
| v1.0 - Four-view workspace             | Released            |
| v1.1 - Real workflow executor          | Planned             |
| v1.2 - Multi-user realtime (Yjs)       | Research            |
| v1.3 - MCP-driven device probes        | Discovery           |
| v2.0 - Offline PWA for field engineers | Proposed            |

</div>

---

## 👨‍💻 Contributing

Pull requests are welcome for bug fixes, performance improvements, and new diagram icons. For larger changes, open an issue first so we can align on scope and direction.

```bash
# Install dependencies
pnpm install

# Start the dev server on http://localhost:3000
pnpm dev

# Produce a production build locally
pnpm build && pnpm start
```

---

## 🖥️ Support & Contact

<div align="center">

<table>
<tr>
<td align="center" width="33%">

### Technical Support

For bugs, deployment questions, and service inquiries

<a href="mailto:support@dynamicdev.asia">
  <img src="https://img.shields.io/badge/support%40dynamicdev.asia-D14836?style=for-the-badge&logo=gmail&logoColor=white" />
</a>

</td>
<td align="center" width="33%">

### Partnership

Integration, custom deployment, and collaboration

<a href="mailto:james.dynamicdev@gmail.com">
  <img src="https://img.shields.io/badge/Partnership_Inquiry-00B4D8?style=for-the-badge&logo=mail&logoColor=white" />
</a>

</td>
<td align="center" width="33%">

### Follow

Stay updated with the rest of the ecosystem

<a href="https://github.com/dynamicdev-official">
  <img src="https://img.shields.io/badge/dynamicdev--official-181717?style=for-the-badge&logo=github&logoColor=white" />
</a>

</td>
</tr>
</table>

</div>

---

## 🔐 License

Released under the MIT License. See [`LICENSE`](./LICENSE) for details.

---

<div align="center">

<img src="https://komarev.com/ghpvc/?username=dynamicdev-official&label=WatchDocs%20views&color=B03A2E&style=for-the-badge" />

**Copyright © 2026 dynamicdev_ official - All Rights Reserved**

*Engineered in Bangkok, Thailand*

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=100&section=footer&animation=twinkling" />

</div>
