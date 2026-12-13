# Project Enceladus

**Open-source 3D seismic and terrain visualization commons built on CesiumJS, live USGS earthquake feeds, Vs30 soil data, and custom GLSL wave shaders.**

Project Enceladus is a modular, browser-based geospatial sandbox designed to make seismic wave propagation, basin soil amplification, and local site terrain legible in 3D. It begins with a **Los Angeles Basin testbed** and is structured into small, self-contained issues so human contributors and AI coding agents can build and test features independently.

---

## Architecture & Open-Source Boundary

Project Enceladus is strictly an **open-data visualization commons**. It relies exclusively on public scientific feeds (USGS GeoJSON, USGS Global Vs30 Mosaic) and open WebGL tooling (CesiumJS).

- **Public Commons (`project-enceladus`):** 3D terrain rendering, live/sample seismic event ingestion, GLSL wave propagation shaders, Vs30 soil overlays, and a standardized JSON **Site Pin** exporter.
- **External Downstream Consumers:** Any commercial architectural, structural, or digital-twin platform (including Daedalus Spatial Analytics) consumes only the exported JSON Site Pin contract—keeping proprietary engines completely decoupled from this repository.

---

## Quick Start (Local Development)

Because browsers block local `fetch()` requests over `file://` URLs, serve the folder with any lightweight local HTTP server:

### Option A: Python (Built-in)
```bash
cd project-enceladus
python -m http.server 8080