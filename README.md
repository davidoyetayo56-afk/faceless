# THE UNABOMBER — Interactive Three.js Documentary

A mobile-friendly browser-based Three.js documentary prototype with animated 3D visuals, chapter navigation, captions, keyboard controls and full-screen mode.

## Run
Serve this folder with a static web server. The page imports Three.js from jsDelivr, so an internet connection is required.

## Scope
This is an interactive visual prototype, not a rendered video and not a narration recording. Its chapter copy is an editorial summary, not the complete original script. The full original script/subtitle ZIP was not available in the repository when this build was created.

---

# THE DANCING PLAGUE OF 1518 — 2D animated documentary

A separate code-driven Remotion production using consistent medieval 2D stick-figure characters, animated Strasbourg environments, frame-based character movement and documentary captions. It is designed as a continuous 90-second 1920×1080 MP4, not a slideshow.

### Render locally
```bash
npm install
npm run render
```

### Automated MP4 render
Every push to `main` runs the **Render documentary** GitHub Actions workflow. When it completes, download `dancing-plague-1518-mp4` from the run's Artifacts section. Manual runs are available under Actions → Render documentary → Run workflow.

The first cut currently contains animated visuals and captions. Recorded narration, music and final sound design are not included yet. Historical claims are qualified where the surviving evidence is uncertain.

The render workflow uses a clean npm install so it does not require a committed lockfile.
