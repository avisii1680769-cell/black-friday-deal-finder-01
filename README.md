# Goodfind — Black Friday price notes

Goodfind is an offline-first Black Friday deal finder. It keeps the offer list in `app/deals.js`, shows the store reference price beside the checked price, and labels the evidence level instead of turning every markdown into a historical-low claim.

[![make.fun competition](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![make.fun rank](https://make.fun/badge/black-friday-deal-finder-01/avisii1680769-cell/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![make.fun reward](https://make.fun/badge/black-friday-deal-finder-01/avisii1680769-cell/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

## Run locally

```sh
node serve.ts
```

Open `http://localhost:8080`. The page uses only files in `app/` at runtime; store and research links are outbound actions from visible links.

## Build the hand-in

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The build copies `app/` and `screenshots/` and writes a dossier using the unchanged kit library in `vendor/makefun-frontend.ts`.
