<p align="center">
  <img src="frontend/public/icon-180.png" width="80" height="80" alt="Lock In icon">
</p>

<h1 align="center">Lock In</h1>

<p align="center">
  <strong>A gym log that stays out of your way. Plan the week, log every set, see the progress.</strong>
</p>

<p align="center">
  <a href="#install-on-android"><img src="https://img.shields.io/badge/DOWNLOAD_APK-e8490f?style=for-the-badge&logo=android&logoColor=white" alt="Download APK"></a>
  &nbsp;
  <a href="#run-it-with-docker"><img src="https://img.shields.io/badge/SELF_HOST-141412?style=for-the-badge&logo=docker&logoColor=white" alt="Self host"></a>
  &nbsp;
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/BUILT_WITH-REACT-141412?style=for-the-badge&logo=react&logoColor=white" alt="Built with React"></a>
</p>

<p align="center">
  <img src="docs/images/home.png" width="250" alt="Home: the week and today's workout">
  <img src="docs/images/plan.png" width="250" alt="Plan: a routine for each weekday">
  <img src="docs/images/stats.png" width="250" alt="Stats: workouts, volume and streaks">
</p>

---

## Install on Android

1. Open the [latest release](https://github.com/riyanj220/lock-in/releases/latest) on your phone.
2. Download `lockin-<version>.apk`.
3. Open the file and allow your browser to install apps when Android asks.

The app works on its own, with your data on the phone. No account needed.

## Run it with Docker

You need [Docker](https://www.docker.com/products/docker-desktop/) and Git.

```bash
git clone https://github.com/riyanj220/lock-in.git
```
```bash
cd lock-in
```
```bash
cp .env.example .env
```
```bash
docker compose up -d --build
```

Then open <http://localhost:8080>. On iPhone, use **Share → Add to Home Screen** from a hosted copy (HTTPS needed).

## Develop

Needs Node 22.

```bash
cd frontend
npm ci
npm run dev
```

The dev server expects the API on port 3000. To try the app with sample data and no API:

```bash
VITE_DEMO=1 npm run dev
```

## Features

- Weekly plan or rotation, with progression rules
- Set, rep, weight and effort logging with a rest timer
- Body weight, measurements and progress charts
- Import from Strong, Hevy and FitNotes

## Releasing an APK

Set the two signing secrets described in [`apk.yml`](.github/workflows/apk.yml), then push a tag that matches the version in `frontend/package.json` (`-f` replaces the tag of the same name copied from openGym):

```bash
git tag -f v1.4.7
git push origin v1.4.7
```

## Credits and licence

Lock In is a restyled fork of [openGym](https://github.com/DuarteSantos8/openGym) by Duarte Santos, changed in December 2026. The code is licensed under [AGPL-3.0](LICENSE).

The exercise images and animations are © Gym visual and are **not** covered by that licence. Non-commercial forks may keep them unchanged; commercial use needs [your own licence](https://gymvisual.com/). See [NOTICE.md](NOTICE.md).
